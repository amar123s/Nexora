import mongoose from "mongoose";
import bcrypt from "bcrypt";

///User Schema
const UserSchema= new mongoose.Schema({
    name:{type:String,required:[true,"Name is required"]},
    email:{type:String,required:[true,"Email is required"],unique:true,lowercase:true,trim:true,
        match:[/^\S+@\S+\.\S+$/,"Please provide valid Email"]},
    password:{type:String,required:[true,"Password is required"],minlength:[6,"Password must be at elast 6 characters"],select:false},
    role:{type:String,enum:["Owner","Member"], dafult:"owner"},
    company:{type:String,trim:true,deafult:""},
    avatar:{type:String,default:""}

},{timestamps:true});

//Pre hooks 
UserSchema.pre("save",async function (next) {
    if (!this.isModified("password"))return next();
    const salt= await bcrypt.genSalt(10);
    this.password= await bcrypt.hash(this.password,salt);
    
})

UserSchema.methods.matchPassword= function(entered){
    return bcrypt.compare(entered,this.password);
};

export const User=mongoose.model("User",UserSchema)