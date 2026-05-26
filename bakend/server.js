import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { connection } from "./service/db.js";
import userrouter from "./router/user.js";
import authrouter from "./router/auth.js";
const port = process.env.PORT || 8080;
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
// Database connection
connection();


app.use("/api/v1",authrouter);
app.use("/api/v1",userrouter);




app.listen(port,()=>{
    console.log(`you are on server ${port}`);
})