import React, { useState } from "react";
import axios from "axios";
import "./Login.css";

const Login = ({ setToken }) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isRegistering, setIsRegistering] = useState(false);

    const handleAuth = async () => {
        try {
            const url = isRegistering ? "http://localhost:5000/register" : "http://localhost:5000/login";
            const response = await axios.post(url, { username, password });

            if (isRegistering) {
                alert("Registration successful!");
                setIsRegistering(false);
            } else {
                localStorage.setItem("token", response.data.token);
                setToken(response.data.token);
                alert("Login successful!");
            }
        } catch (error) {
            alert(`Failed: ${error.response?.data?.error || "Something went wrong"}`);
        }
    };

    return (
        <div className="auth-container">
            <h2>{isRegistering ? "Register" : "Login"}</h2>
            <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button onClick={handleAuth}>{isRegistering ? "Register" : "Login"}</button>

            <p onClick={() => setIsRegistering(!isRegistering)} className="toggle-auth">
                {isRegistering ? "Already have an account? Login here" : "Don't have an account? Register here"}
            </p>
        </div>
    );
};

export default Login;
