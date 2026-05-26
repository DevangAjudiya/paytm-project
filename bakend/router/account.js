
import authmiddleware from '../midleware/auth.js';
import mongoose from 'mongoose';
import accountmodel from '../model/account.js'
import express from 'express'
const accountrouter = express.Router();

accountrouter.get("/totalbalance",authmiddleware,async (req,res) =>{
    const user = req.userid;
    const account = await accountmodel.find({
        user
    })
    let amount=0
    res.json({
        "balans" : account.map(account = {
            amount=account.balance+amount
        })
    })
})

accountrouter.get("/balace",authmiddleware,async (req,res) =>{
    
    const user = req.userid;
    const account = req.account;
    const account = await accountmodel.find({
        user
    })
    const specificAccount = account.find(account => account._id.toString() === account.toString())
    res.json({
        "balans" : specificAccount.balance
    })
})


accountrouter.post("/transfer",authmiddleware,async (req,res) =>{
    const {amount,accountid} = req.body;
    const session = await mongoose.startSession();


    session.startTransaction();
    const user = req.userid;
    const from_account = await accountmodel.findOne({
        user
    });

    if (from_account.balance < amount) {
        return res.status(400).json({
            message: "Insufficient balance"
        })
    }
    const transferacccout = await accountmodel.findOne({
        accountid
    })
    if(!transferacccout){
        return res.status(411).json({
            "massage" : "your given transfer account is not found"
        })
    }
    const useraccount= await accountmodel.findOneAndUpdate({
        userid
    },{
        $inc : (balance-parseInt(amount))
    })
    const transferacccout = await accountmodel.findByIdAndUpdate({
        accountid
    },{
        $inc : (balance+parseInt(amount))
    })

    await session.commitTransaction();

    res.json({
        "massage" : "transaction has been complate"
    })

})
export default accountrouter;
