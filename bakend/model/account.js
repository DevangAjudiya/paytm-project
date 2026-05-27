import mongoose from "mongoose";
import usermodel from "./user.js";
import express from "express"

const accountSchema = new mongoose.Schema({
    userid : {
        type : mongoose.Schema.Types.ObjectId,
        ref : usermodel,
        required : true
    },
    balance : {
        type : Number,
        required : true
    }
})

const accountmodel = mongoose.model("account",accountSchema);

export default accountmodel;