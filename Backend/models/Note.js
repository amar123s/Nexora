import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
    owner:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true},
    content:{type:String,required:[true,"Note content in Required"]},
    lead:{type:mongoose.Schema.Types.ObjectId,ref:"lead",default:null},
    contact:{type:mongoose.Schema.Types.ObjectId,ref:"Contact",default:null},
    pinned:{type:Boolean,deault:false}
},{timestamps:true})


export const Note = mongoose.model("Note",noteSchema)