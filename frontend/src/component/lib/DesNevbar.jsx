import React from "react"
import { useNavigate } from "react-router-dom";
export default function DesNevbar(){
    const navigate = useNavigate();
    return (
        <>
        <div className='flex justify-between items-center h-10 bg-blue-200'>
              <span className="font-bold">paytm</span>
              <div>
                <span className = "color-blue-500 p-2">hello</span>
                <span className="bg-gray-300 rounded-full p-1.5 m-1">U</span>
                <span onClick={() => {
                    localStorage.removeItem("token");
                    navigate("/login");
                }
                } className="p-2 hover:underline cursor-pointer">logout</span>
              </div>
        </div>
        </>

    )
}