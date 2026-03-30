import express from "express";
import dotenv from "dotenv";
dotenv.config();

const app=express();

app.get("/",(req,res)=>{
     res.json({message:"Server is running small changes added github actions"})
})

const PORT=process.env.PORT ?? 8000

app.listen(PORT,()=>{
    console.log(`server is running on PORT ${PORT}`);
    
})