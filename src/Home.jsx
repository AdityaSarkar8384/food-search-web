import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function Home() {
    const navigate = useNavigate();
    const logout = () => {
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div>
            <Navbar />
            <div className="home">
                <h2>Welcome Home Page!</h2>
                <button onClick={logout}>Logout</button>
                <button onClick={() => navigate("/mainpage")}>Go to Food Items</button>
            </div>
        </div>
    );
}

export default Home;
