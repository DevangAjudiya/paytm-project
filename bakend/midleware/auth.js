import JWT_SECREAT from "../config.js";
import JWT from "jsonwebtoken"

export default function authmiddleware(req,res,next){
    const authtoken = req.headers.authorization;
    if(!authtoken || !authtoken.startsWith('barear')){
        return res.status(403).json({
            massage : "invalid token"
        })
    }
    const token = authtoken.split(" ")[1];
    try{
        const decoded= JWT.verify(token.userid,JWT_SECREAT);
        if(decoded.userid){
            req.userid = decoded.userid
            next();
        }else{
             return res.status(403).json({
            massage : "error while token decode"
        })
        }
        
    }catch(e){
        return res.status(403).json({
            massage : "error while token decode"
        })
    }
}