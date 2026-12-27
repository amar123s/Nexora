import "dotenv/config"
import express from "express";
import cors from "cors";
import morgan from "morgan";

import { connectDB } from "./config/db.js";
import { Notfound,errorHandler } from "./middleware/error.middleware.js";

import authRoutes from "./routes/auth.routes.js";
import leadRoutes from "./routes/lead.routes.js";
import contactRoutes from "./routes/contact.routes.js"
import noteRoutes from "./routes/notes.route.js"
import taskRoutes from "./routes/task.routes.js"
import aiRoutes from "./routes/ai.routes.js";
import analyticRoutes from "./routes/analystics.routes.js"

const app=express();

// Middlewaressss
app.use(
    cors({
    origin: process.env.CLIENT_URL ||"http://localhost:5173",
    credentials:true
})
);

app.use(express.json({limit: "1mb"}));
app.use(express.urlencoded({extended:true}));
if(process.env.NODE_ENV !=="production") app.use(morgan("dev"));


//Routess

app.use("/api/health",(req,res)=>
    res.json({sucess:true,status:"ok",service:"Nexora CRM API"})
);

app.use("/api/auth",authRoutes);
app.use("/api/leads",leadRoutes);
app.use("/api/contacts",contactRoutes);
app.use("/api/notes",noteRoutes);
app.use("/api/tasks",taskRoutes);
app.use("/api/ai",aiRoutes);
app.use("/api/analytics",analyticRoutes);



//Error Handlerss

app.use(Notfound);
app.use(errorHandler);

//BOOOT//

const PORT = process.env.PORT || 3000;

const start = async()=>{
    try{
        await connectDB();
        app.listen(PORT,()=>{
            console.log(`Nexora API running on ${PORT}`)
        });
    }catch(err){
        console.error("X Failed to start server",err.message);
        process.exit(1);
    };
};

start();

export default app
