import { useState } from "react";
import Mealcards from "./Mealcards";
import Navbar from "./Navbar";

function Mainpage() {
    const [data, setData] = useState([]);
    const [search, setSearch] = useState("");

    const handleInput = (e) => setSearch(e.target.value);

    const myFun = async () => {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);
        const jsonData = await res.json();
        setData(jsonData.meals || []);
    };

    return (
        <div className="container">
            <Navbar/>
            <div className="searchBar">
                <input type="text" placeholder="Enter your dish" onChange={handleInput}/>
                <button onClick={myFun}>Search</button>
            </div>
            <Mealcards detail={data} />
        </div>
    );
}

export default Mainpage;
