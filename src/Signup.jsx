import { useNavigate, Link } from "react-router-dom";
import Navbar from "./Navbar";
import { useState } from "react";

function Signup() {
    const userDetail = { name: "", email: "", password: "" };
    const [data, setData] = useState(userDetail);
    const navigate = useNavigate();

    const handleInput = (e) => {
        const { name, value } = e.target;
        setData({ ...data, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!data.name || !data.email || !data.password) {
            alert("Please enter Details");
            return;
        }
        const getData = JSON.parse(localStorage.getItem("user") || "[]");
        let arr = [...getData];
        arr.push(data);
        localStorage.setItem("user", JSON.stringify(arr));
        alert("SignUp Successful!");
        navigate("/login");
    };

    return (
        <div>
            <Navbar />
            <div className="main-page">
                <form onSubmit={handleSubmit}>
                    <div className="heading">
                        <p>Sign Up</p>
                    </div>
                    <div className="account">
                        <input type="text" name="name" placeholder="Enter Your Name" onChange={handleInput}/>
                        <input type="email" name="email" placeholder="Enter Your Email" onChange={handleInput}/>
                        <input type="password" name="password" placeholder="Enter Your password" onChange={handleInput}/>
                        <p>Already have an account? <Link to="/login">Login</Link></p>
                    </div>
                    <button>SignUp</button>
                </form>
            </div>
        </div>
    );
}

export default Signup;
