import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [error, setError] = useState("");

    const handleSignUp = async () => {
        try {
            const res = await fetch("http://localhost:8080/api/v1/auth/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ username, password, firstName, lastName })
            });

            const resdata = await res.json();

            if (!res.ok) {          
                setError(resdata.message);
            } else {
                setError("");
                localStorage.setItem("token", resdata.token);
                navigate("/dashboard");
            }
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="flex justify-center items-center h-screen">
            <div className="w-96 p-4 border rounded">
                <h1 className="text-2xl font-bold mb-4">Sign Up</h1>
                {error && <div className="text-red-500 mb-4">{error}</div>}
                <input                                             
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    type="text"
                    placeholder="First Name"
                    className="w-full p-2 mb-4 border rounded"
                />
                <input
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    type="text"
                    placeholder="Last Name"
                    className="w-full p-2 mb-4 border rounded"
                />
                <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    type="text"
                    placeholder="Username"
                    className="w-full p-2 mb-4 border rounded"
                />
                <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    placeholder="Password"
                    className="w-full p-2 mb-4 border rounded"
                />
                <button
                    onClick={handleSignUp}
                    className="w-full p-2 bg-blue-500 text-white rounded"
                >
                    Sign Up
                </button>
                <div className="text-sm mt-4">
                    Already have an account?{" "}
                    <span
                        onClick={() => navigate("/login")}
                        className="text-blue-500 cursor-pointer"
                    >
                        Login
                    </span>
                </div>
            </div>
        </div>
    );
}