import { Link } from "react-router-dom";

function Mealcards({ detail }) {
    if (!detail || detail.length === 0) {
        return <p style={{color: "red"}}>No meals found. Please enter your dish!</p>;
    }

    return (
        <div className="meals">
            {detail.map((curItem) => (
                <div key={curItem.idMeal} className="meal-card">
                    <img src={curItem.strMealThumb} alt={curItem.strMeal} />
                    <p>{curItem.strMeal}</p>
                    <Link to={`/recipe/${curItem.idMeal}`}>
                        <button>Recipe</button>
                    </Link>
                </div>
            ))}
        </div>
    );
}

export default Mealcards;
