import mongoose from "mongoose";
import express from "express"
import usermodel from "../model/user.js"
import authmiddleware from "../midleware/auth.js";
import * as zod from "zod"
const userrouter = express.Router();

const updateBody = zod.object({
	password: zod.string().optional(),
    firstName: zod.string().optional(),
    lastName: zod.string().optional(),
})

userrouter.put("/", authmiddleware, async (req, res) => {
    const { success } = updateBody.safeParse(req.body)
    if (!success) {
        res.status(411).json({
            message: "Error while updating information"
        })
    }

	await User.updateOne({ _id: req.userId }, req.body);
	
    res.json({
        message: "Updated successfully"
    })
})

userrouter.get("/bulk",async (req,res)=>{
    let filter = req.query.filter ||  "";
    filter = filter.trim();
    const respons = await usermodel.find({
        $or : [{
            firstname : {
                "$regex" : filter
            }
        },{
            lastname :{
                "$regex": filter
            }
        }]
    })

    res.json({
        user : respons.map(user =>(
            {
            username :user.username,
            firstName : user.firstname,
            lastName : user.lastname,
            _id:user._id
        }))
    })
})


export default userrouter;