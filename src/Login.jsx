import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [msg, setMsg] = useState("");
    const navigate = useNavigate();

    const handleInput = (event) => {
        const { name, value } = event.target;
        if (name === "email") setEmail(value);
        if (name === "password") setPassword(value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!email || !password) {
            alert("Please enter Details!");
            return;
        }

        let getDetails = JSON.parse(localStorage.getItem("user") || "[]");
        const userFound = getDetails.find(
            (u) => u.email === email && u.password === password
        );

        if (userFound) {
            alert("Login Successful!");
            navigate("/mainpage"); // Directly Food Items page
        } else {
            setMsg("Invalid Email or Password!");
        }
    };

    return (
        <div>
            <Navbar />
            <div>
                <p className='errmsg'>{msg}</p>
                <form onSubmit={handleSubmit} className='login-form'>
                    <div className="heading">
                        <p>LogIn</p>
                    </div>
                    <div className='account'>
                        <input 
                            type='text' 
                            name='email' 
                            placeholder='Enter Your Email' 
                            onChange={handleInput}
                        />
                        <input 
                            type='password' 
                            name='password' 
                            placeholder='Enter Your Password'
                            onChange={handleInput}
                        />
                        <p>If you have to create account? <a href='/'>Sign Up</a></p>
                    </div>
                    <button>LogIn</button>
                </form>
            </div>
        </div>
    );
}

export default Login;
