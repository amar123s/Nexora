import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { asyncHandler } from "../util/asyncHandler.js";
import { ApiError } from "../util/apierror.js"; 


export const protect = asyncHandler(async(req,res,next)=>{
    let token;
    const header=req.headers.authorization;

    if(header&&header.startsWith("Bearer")){
        token=header.split(" ")[1];
    }

    if(!token){
        throw new ApiError(401,"Not authorized, no token Provided");
    }

    let decoded;
    try{
        decoded=jwt.verify(token,process.env.JWT);
    }catch{
        throw new ApiError(401,"Not authorized, Token is invalid or expired");
    }

    const user= await User.findById(decoded.id);
    if(!user){
        throw new ApiError(401,"Not,authorized, user no longer exists")
    }
    req.user=user;
    next();
})