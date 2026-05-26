import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { connection } from "./service/db.js";
import userrouter from "./router/user.js";
import authrouter from "./router/auth.js";
import accountrouter from "./router/account.js";
dotenv.config();
const port = 8080 ;

const app = express();
app.use(cors());
app.use(express.json());
// Database connection
connection();


app.use("/api/v1/auth",authrouter);
app.use("/api/v1/user",userrouter);
app.use("/api/v1/account",accountrouter);



app.listen(port,()=>{
    console.log(`you are on server ${port}`);
})