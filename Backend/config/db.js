import mongoose from "mongoose";
export const connectDB=async()=>{
    
    const uri= process.env.MONGO_URI;
    if(!uri){
        throw new error("MONGO_URI is not defined in enviroment Variable");
    }

    mongoose.set("strictQuery",true);
    const conn = await mongoose.connect(uri,{
        serverSelectionTimeoutMS:1000,
    });

    console.log(
        `MongoDb connected: ${conn.connection.host}/${conn.connection.name}`
    );
    return conn;
}