import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function RecipeDetails() {
    const { id } = useParams();
    const [meal, setMeal] = useState(null);

    useEffect(() => {
        const fetchMeal = async () => {
            const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
            const data = await res.json();
            setMeal(data.meals[0]);
        };
        fetchMeal();
    }, [id]);

    if (!meal) return <p>Loading...</p>;

    return (
        <div className="recipe-detail">
            <h2>{meal.strMeal}</h2>
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <h3>Category: {meal.strCategory}</h3>
            <h4>Area: {meal.strArea}</h4>

            <h3>Ingredients:</h3>
            <ul>
                {Array.from({ length: 20 }, (_, i) => {
                    const ingredient = meal[`strIngredient${i+1}`];
                    const measure = meal[`strMeasure${i+1}`];
                    return ingredient ? <li key={i}>{ingredient} - {measure}</li> : null;
                })}
            </ul>

            <h3>Instructions:</h3>
            <p style={{ textAlign: "justify" }}>{meal.strInstructions}</p>

            <Link to="/mainpage">
                <button>Back</button>
            </Link>
        </div>
    );
}

export default RecipeDetails;
