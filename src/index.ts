import { PrismaClient } from "@prisma/client";
import express from "express"

const app=express();
const client=new PrismaClient();
app.use(express.json())

app.get("/",(req,res)=>{
    res.send("hello coder army!")
})

const PORT=3000;

app.listen(PORT,()=>{
    console.log(`server is runing on ${PORT}`)
})

