import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function Login(){
    
    const navigate = useNavigate();
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [error,setError] = useState("");

    const handleLogin = async () => {
        
        try{
            const res = await fetch("http://localhost:8080/api/v1/auth/signin",{
                method:"post",
                headers : {
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify({
                    username,
                    password   
            })
            })
            const resdata = await res.json();
            if(resdata.message != "user sign in successfully"){
                setError(resdata.message);
            }
            else{ 
                setError("");
                localStorage.setItem("token",resdata.token);
                navigate("/dashboard");
                
            }  
        }catch(err){
            console.log(err);
        }
     }

    return (
        <>
        <div className="flex justify-center items-center h-screen">
            <div className="w-96 p-4 border rounded">
                <h1 className="text-2xl font-bold mb-4">Login</h1>
                {error && <div className="text-red-500 mb-4">{error}</div>}
                <input onChange={(e) => setUsername(e.target.value)} type="text" placeholder="Username" className="w-full p-2 mb-4 border rounded"/>
                <input onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="w-full p-2 mb-4 border rounded"/>
                <button onClick={() => {
                    handleLogin();
                }} className="w-full p-2 bg-blue-500 text-white rounded">Login</button>
                <div className="text-sm mt-4">
                    Don't have an account? <span onClick={() => navigate("/signup")} className="text-blue-500 cursor-pointer">Sign Up</span>
                </div>
            </div>
        </div>
        </>
    )
}