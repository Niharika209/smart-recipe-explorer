import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";
import foodBg from "../assets/food.jpg";

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [explanation, setExplanation] = useState("");

  useEffect(() => {
    API.get(`/recipes/${id}`).then((res) => setRecipe(res.data));
  }, [id]);

  const explainRecipe = async () => {
    const res = await API.post("/ai/explain", {
      instructions: recipe.instructions
    });
    setExplanation(res.data.explanation);
  };

  if (!recipe) return <p>Loading...</p>;

  return (
    <div className="min-h-screen p-6" style={{ backgroundImage: `url(${foodBg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
      <div className="max-w-3xl mx-auto bg-white/60 backdrop-blur-md p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-4">{recipe.name}</h2>

        <p className="mb-2"><strong>Cuisine:</strong> {recipe.cuisine}</p>
        <p className="mb-2"><strong>Prep Time:</strong> {recipe.prepTimeMinutes} min</p>
        {recipe.difficulty && (
          <p className="mb-2"><strong>Difficulty:</strong> <span className="capitalize">{recipe.difficulty}</span></p>
        )}
        <p className="mb-2">
          {recipe.isVegetarian ? "🌱 Vegetarian" : "🍗 Non-Vegetarian"}
        </p>
        {recipe.tags && recipe.tags.length > 0 && (
          <div className="mb-4">
            <strong>Tags:</strong>
            <div className="flex flex-wrap gap-2 mt-1">
              {recipe.tags.map((tag, idx) => (
                <span key={idx} className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <h3 className="font-semibold mt-4">Instructions</h3>
        <p className="mt-2 text-gray-700">{recipe.instructions}</p>

        <button
          onClick={explainRecipe}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Explain with AI
        </button>

        {explanation && (
          <div className="mt-6 bg-gray-50/50 backdrop-blur-md p-4 rounded border">
            <h4 className="font-semibold mb-2">AI Explanation</h4>
            <p>{explanation}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeDetail;
