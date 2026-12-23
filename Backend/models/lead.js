import mongoose from "mongoose";

export const LEAD_STATUSES=["New","Qualified","proposal","Won","Lost"];
export const LEAD_PRIORITIES=["Low","High","Medium"];

const leadschema= new mongoose.Schema({
    owner:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true},
    name:{type:String,trim:true,required:[true,"Lead name is required"]},
    email:{type:String,trim:true,deafult:"",lowercase:true},
    phone:{type:String,trim:true,deafult:""},
    company:{type:String,trim:true,deafult:""},
    status:{type:String,enum:LEAD_STATUSES,deafult:"New",index:true},
    priority:{type:String,enum:LEAD_PRIORITIES,deafult:"medium"},
    source:{type:String,enum:["Website","Referral","Cold Outreach","Social","Event","other"],deafult:"other"},
    value:{type:Number,deafult:0,min:0},
    notes:{type:String,default:""},
    tags:[{type:String,trim:true}],
    aisummary:{type:String,deafult:""},
    aiRiskScore:{type:Number,deafult:null},
    order:{type:Number,deafult:0},


},{timestamps:true})


export const Lead= mongoose.model("Lead",leadschema)