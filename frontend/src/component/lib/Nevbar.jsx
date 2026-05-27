import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
export default function Nevbar(){

    const navigate = useNavigate();

    return (
        <>
        <div className="flex justify-between items-center h-8 bg-blue-200">
           <span className="font-bold">paytm</span>
           <div>
                <span className="p-2 hover:underline cursor-pointer">about</span>
                <span className="p-2 hover:underline cursor-pointer">contact</span>
                <span className="p-2 hover:underline cursor-pointer">help</span>
                <span onClick= {()=>{
                    navigate("/signup")
                }} className="pr-1 m-0 rounded bg-blue-500 text-white hover:underline cursor-pointer">signup</span>
                <span onClick= {()=>{
                    
                    navigate("/login")
                }}className="p-0 m-0 rounded bg-blue-500 text-white hover:underline cursor-pointer">login</span>
           </div>
           
        </div>
        </>
    )
}