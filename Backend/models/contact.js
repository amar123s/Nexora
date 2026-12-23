import mongoose, { model } from "mongoose";

const contactSchema= new mongoose.Schema({

    owner:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true},
    name:{type:String,trim:true,required:[true,"Lead name is required"]},
    email:{type:String,trim:true,default:"",lowercase:true},
    phone:{type:String,trim:true,default:""},
    company:{type:String,trim:true,default:""},
    notes:{type:String,default:""},
    tags:[{type:String,trim:true}],
    title:{type:String,trim:true,default:""},
    favorite:{type:Boolean,default:false}

},{timestamps:true})

export const Contact = mongoose.model("Contact",contactSchema)