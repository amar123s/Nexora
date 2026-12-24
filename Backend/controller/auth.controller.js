import { User } from "../models/User.js";
import { asyncHandler } from "../util/asyncHandler.js";
import { ApiError } from "../util/apierror.js";
import { generateToken } from "../util/jwt.js";

const toClientUser=(user)=>({
    id:user._id,
    name:user.name,
    email:user.email,
    role:user.role,
    company:user.company,
    avatar:user.avatar,
    createdAt:user.createdAt
});

export const register= asyncHandler(async(req,res)=>{
    const {name,email,password,company} = req.body;

    if(!name||!email||!password){
        throw new ApiError(409,"Name,email and password are required");
    }

    const exists = await User.findOne({email:email.toLowerCase()});
    if(exists){
        throw new ApiError(409,"An account with that email already exists");
    }
    const user = await User.create({name,email,password,company});


    res.status(201).json({
        sucess:true,
        token:generateToken(user._id),
        user:toClientUser(user),
    })
})

export const login= asyncHandler(async(req,res)=>{
    const {email,password}= req.body;

    if(!email||!password){
        throw new ApiError(400,"Email and password are required");
    }

    const user = await User.findOne({email:email.toLowerCase()}).select("+password");
    if(!user|| !(await user.matchPassword(password))){
        throw new ApiError(401,"Invalid email or password");
    }

    res.json({
        sucess:true,
        token:generateToken(user._id),
        user:toClientUser(user),
    });
})

export const getMe = asyncHandler(async(req,res)=>{
    res.json({sucess:true,user:toClientUser(req.user)});
})

export const updateProfile= asyncHandler(async(req,res)=>{
    const {name,company,avatar,password}=req.body;
    const user= req.user;

    if(name !== undefined) user.name=name;
    if(company !== undefined) user.company=company;
    if(avatar !== undefined) user.avatar=avatar;
    if(password !== undefined) user.password=password;

    await user.save();
    res.json({sucess:true,user:toClientUser(user)})
})