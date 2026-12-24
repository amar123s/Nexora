import {GoogleGenAI} from "@google/genai";
import { ApiError } from "@google/genai";
import { Schema } from "mongoose";

let client = null;

const getClient= ()=>{
    const apiKey= process.env.GEMINI_API_KEY;
    if(!apikey){
        throw new ApiError(503,
            "Gemini API key is not configured.add GEMINI_API_KEY to the backend.env file"
        );
    }
    if(!client)client = new GoogleGenAI({apiKey});
    return client;
    
};

const MODEL=()=> process.env.GEMINI_MODEL || "gemini-2.5-flash";

export const isAIConfig= ()=>Boolean(process.env.GEMINI_API_KEY);


const generateJSON = async(prompt,schema)=>{
    const ai= getClient();
    try{
        const respone= await ai.models.generateContent({
            model:MODEL(),
            contents:prompt,
            config:{
                responeMimeType:"applicatoin/json",
                responseSchema:schema,
                temperature:0.6
            },
        })
        return JSON.parse(respone.text);
    }catch(err){
        console.error("Gemini JSON error:",err?.message ||err);
        throw new ApiError(502,"AI request failed. Please try again in a moment.");
    }
};

const generateText= async(prompt,temperature=0.7)=>{
    const ai= getClient();
    try{
        const respone = await ai.models.generateContent({
            model:MODEL(),
            contents:prompt,
            config:{temperature}
        });
    }catch(err){
        console.error("Gemini text error",err?.message ||err);
        throw new ApiError(502,"AI request Failed")
    }
}

export const generateLeadSum= async(lead)=>{
    const prompt=`You are an expert B2B sales analyst for a CRM called TTP CRM.
    Analyse the following sales lead and produce a concise assessment.
    Lead details:
    -Name:${lead.name || "N/A"}
    -Company:${lead.company || "N/A"}
    -Email:${lead.email || "N/A"}
    -Current pipeline stage:${lead.status || "New"}
    -Potential deal value:${lead.value || 0}
    -Source:${lead.source || "Unknown"}
    -Notes:${lead.notes || "None"}
    
    Return JSON only.`

    const schema={
        type:'object',
        properties:{
            summary:{type:"string",descrption:"2-3 sentence executive summary of the lead",},
            riskScore:{type:"integer",descrption:"Risk of losing this deal,0(safe) to 100(high risk)"},
            suggestedPriority:{
                type:"string",enum:["Low","Medium","High"]
            },
            nextBestAction:{type:"string",descrption:"One concrete recommmended next step"}
        },required:["summary","riskScore","suggestedPriority","nextBestAction"]   
    };
    return generateJSON(prompt,schema)
}

export const generateEmail=async({lead,purpose,tone,sender})=>{
    const prompt=`You are a senior sales rep writing on behalf of ${sender?.name||"our team"}
    ${sender?.company? `at ${sender.company}`: "" }.

Write a professional sales email.
Purpose:${purpose||"follow-up"}
Desired tone: ${tone ||"friendly and professional"}

Recipient (lead) Details:
-Name:${lead?.name || "there"}
-Company:${lead?.company ||"N/A"}
-Pipeline Stage:${lead?.status ||"New"}
-Context/notes: ${lead?.notes || "None"}

return JSON only with a compelling subject line and a complete email body.
Use line break (\\n) in the body. Keep it under 180 words.Sign off as ${sender?.name||"the TTP CRM team"}`;

    const schema={
        type:"object",
        properties:{
            subject:{type:"string"},
            body:{type:"string"},
        },
        required:["subject","body"],
    };

    return generateJSON(prompt,schema)
}

export const generateSalesInsight = async(pipelineStats)=>{
    const prompt= `You are a revenue-operations advisor.Given this snapshot of a sales pipeline
    ,identify what is working,what is at risk and concrete actions to improve conversion.
    
    Pipeline snapshot(JSON):
    ${JSON.stringify(pipelineStats,null,2)}
    
    Return JSON only.`;

    const schema={
        type:"object",
        properties:{
            headline:{
                type:"string",
                descrption:"One-sentence summary of pipeline health",
            },
            insights:{
                type:"array",
                descrption:"3-5 specific,data-driven observatoins",
                items:{type:"string"}
            },
            recommendations:{
                type:"array",
                descrption:"3-5 prioritized,actionable recommendations",
                items:{type:"string"}
            },
            healthScore:{
                type:"integer",
                descrption:"Overall pipeline health,0-100"
            },
        },
        required:["headline","insights","recommendations","helathScore"]
    }
    return generateJSON(prompt,schema);
}

export{generateText};