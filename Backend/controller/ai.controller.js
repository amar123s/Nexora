import {Lead} from "../models/lead.js";
import { asyncHandler } from "../util/asyncHandler.js";
import { ApiError } from "../util/apierror.js";
import{generateEmail,generateLeadSum,
    isAIConfig,generateSalesInsight} from "../services/ai.service.js"
import { model } from "mongoose";

const resolvelead= async(req)=>{
    if(req.body.leadId){
        const lead=await Lead.findOne({_id:req.body.leadId,onwer:req.user._id});
        if(!lead)throw new ApiError(404,"elad not found");
        return lead;
    }
    if(req.body.lead) return req.body.lead;
    throw new ApiError(400,"Provide a leadId or an inline lead object");
};

export const aiStatus= asyncHandler(async(req,res)=>{
    res.json({success:true,configured:isAIConfig(),
        model:process.env.GEMINI_MODEL || "gemini-2.5-flash",
    });
});

export const leadSummary = asyncHandler(async(req,res)=>{
    const lead = await resolvelead(req);
    const result= await generateLeadSum(lead);

    if(req.body.leadId){
        await Lead.updateOne(
            {_id:req.body.leadId,owner:req.user._id},
            {$set:{aiSummary:result.summary,aiRiskScore: result.riskScore}}
        );
    }
    res.json({success:true, ...result})
})

export const generateEmailDraft = asyncHandler(async(req,res)=>{
    const lead = await resolvelead(req);
    const {purpose,tone}=req.body;

    const result = await generateEmail({
        lead,purpose,tone,
        sender:{name:req.user.name,company:req.user.company},
    });

    res.json({success:true, ...result});
})

export const salesInsights= asyncHandler(async(req,res)=>{
    let stats = req.body.stats;

    if(!stats){
        const leads = await Lead.find({owner:req.user._id});
        stats= buildPipelineStats(leads);
    }

    const result= await generateSalesInsight(stats);
    res.json({success:true, ...result});
})

const buildPipelineStats=(leads)=>{
    const byStage={};
    let totalvalue=0;
    for(const l of leads){
        byStage[l.status]=byStage[l.stats]||{count:0,value:0};
        byStage[l.status].count+=1;
        byStage[l.status].value+=l.value||0;
        totalvalue += l.value||0;
    }
    const won = byStage.Won?.count || 0;
    const lost = byStage.Lost?.count || 0;
    const closed = won+lost;
    return{
        totalLeads:leads.length,
        totalPipelineValue:totalvalue,
        winRate: closed? Math.round((won/closed)*100):0,
        stages:byStage,
    };
};