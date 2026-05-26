import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

export const connection = async () => {
    try {
        await mongoose.connect(process.env.MONGOOSE_URI);
        console.log("connected to db");
    } catch (error) {
        console.error("Error connecting to db:", error);
    }
};