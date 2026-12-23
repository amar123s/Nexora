import { ApiError } from "../util/apierror.js";

// 404 Error handler for Unmatched Routes //
export const Notfound=(req,res,next)=>{
    next(new ApiError(404,`Route not found: ${req.method} ${req.originalUrl}`))
}

//elist-disable-next-line no unused-vars
export const errorHandler=(err,req,res,next)=>{
    let statusCode = err.statusCode ||500;
    let message = err.message || "Internal server error";

    //Mongoose: wrong object ID
    if(err.name =="CastError"){
        statusCode=400;
        message=`Invalid ${err.path}: ${err.value}`;
    }

    //Mongoose: Dupliacte key
    if(err.code== 11000){
        statusCode=409;
        const field = Object.keys(err.KeyValue||{})[0] || "field";
        message = `A record with ${field} already exists`;
    }

    //Mongoose: Schema Validation

    if(err.name==="ValidationError"){
        statusCode=400;
        message=Object.values(err.errors).map((e)=>e.message).join(",");
    }

    if (process.env.NODE_ENV !== "production" && statusCode===500){
        console.error("X",err);
    }

    res.status(statusCode).json({
        sucess:false,
        message,
        ...(process.env.NODE_ENV !== "production" && statusCode === 500?
        {stack:err.stack}:{}),
    })
}