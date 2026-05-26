import mongoose from "mongoose";
import express from "express"
import usermodel from "../model/user.js"
import JWT from "jsonwebtoken"
import * as z from "zod"
import JWT_SECRET from "../config.js"
const authrouter = express.Router();


const userschema = z.object({
    username : z.string().email(),
    password : z.string(),
    firstname: z.string(),
    lastname : z.string()

})

authrouter.post("/signup",async(req,res)=>{
    const {success} = userschema.safeParse(req.body);
    if(!success){
        return res.json({
                     massage : "Email already taken / Incorrect input"
                })
    }
    
    const {username , password ,firstname,lastname } = req.body
    const user = await usermodel.findOne({
        username : username
    })
    if(user){
        return res.json({
            massage : "user already exist"
        })
    }

    const respons= await usermodel.create(
        {
            username,
            password,
            firstname,
            lastname
        }
    )
    const userid = respons._id;
    const token = JWT.sign({
        userid
    },JWT_SECRET);
    
    await Account.create({
        userId: userid,
        balance: 1 + Math.random() * 10000
    })

    res.json({
        massage : "user createad successfully",
        token : "barear " + token
    })
})

const signinbody = z.object({
    username: z.string().email(),
    password : z.string()
})
authrouter.post("/signin",async(req,res)=>{
    const body = req.body;

    const {success} = signinbody.safeParse(body);
    if(!success){
        return res.json({
            massage : "give vallid input"
        })
    }

    const existuser = await usermodel.findOne({
        username:body.username,
    })

    if(existuser.password != body.password){
        return res.json({
            massage : "password is invalid"
        })
    }
    if(existuser){
        const token = JWT.sign({
            userid : existuser._id
        },JWT_SECRET);

        res.json({
            massage : "user sign in successfully",
            token : `barear ${token}`
        })
        return;
    }
    res.status(411).json({
        message : "Error while logging in " 
    })



})



export default authrouter;