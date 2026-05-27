import express from "express";
import usermodel from "../model/user.js";
import JWT from "jsonwebtoken";
import * as z from "zod";
import bcrypt from "bcrypt";                  
import accountmodel from "../model/account.js";
import JWT_SECRET from "../config.js";

const authrouter = express.Router();

const userschema = z.object({
    username:  z.string().email(),
    password:  z.string(),
    firstname: z.string(),
    lastname:  z.string()
});

authrouter.post("/signup", async (req, res) => {
    const { success } = userschema.safeParse(req.body);
    if (!success) {
        return res.status(400).json({               
            message: "Invalid input"
        });
    }

    const { username, password, firstname, lastname } = req.body;

    const existingUser = await usermodel.findOne({ username });
    if (existingUser) {
        return res.status(400).json({               
            message: "User already exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);  

    const response = await usermodel.create({
        username,
        password: hashedPassword,                   
        firstname,
        lastname
    });

    const userid = response._id;
    const token = JWT.sign({ userid }, JWT_SECRET);

    await accountmodel.create({
        userid,
        balance: 1 + Math.random() * 10000
    });

    res.status(201).json({
        message: "User created successfully",
        token: "Bearer " + token
    });
});

const signinbody = z.object({
    username: z.string().email(),
    password: z.string()
});

authrouter.post("/signin", async (req, res) => {
    const { success } = signinbody.safeParse(req.body);
    if (!success) {
        return res.status(400).json({               // ✅ Fix 3
            message: "Invalid input"
        });
    }

    const existuser = await usermodel.findOne({ username: req.body.username });

    if (!existuser) {                               // ✅ Fix 1 — check existence first
        return res.status(401).json({
            message: "User not found"
        });
    }

    const isMatch = await bcrypt.compare(req.body.password, existuser.password); // ✅ Fix 2
    if (!isMatch) {
        return res.status(401).json({               // ✅ Fix 1 + 3
            message: "Invalid password"
        });
    }

    const token = JWT.sign({ userid: existuser._id }, JWT_SECRET);
    res.status(200).json({
        message: "Signed in successfully",
        token: `Bearer ${token}`
    });
});

export default authrouter;