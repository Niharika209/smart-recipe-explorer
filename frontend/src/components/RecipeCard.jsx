import { Link } from "react-router-dom";

const RecipeCard = ({ recipe }) => {
  return (
    <div className="border rounded-lg p-4 hover:shadow-lg transition bg-white/65 backdrop-blur-md">
      <h3 className="text-xl font-semibold mb-2">{recipe.name}</h3>

      <p className="text-sm text-gray-600">
        Cuisine: {recipe.cuisine}
      </p>

      <p className="text-sm text-gray-600">
        Prep Time: {recipe.prepTimeMinutes} min
      </p>

      {recipe.difficulty && (
        <p className="text-sm text-gray-600">
          Difficulty: <span className="capitalize">{recipe.difficulty}</span>
        </p>
      )}

      <p className="text-sm mt-2">
        {recipe.isVegetarian ? "🌱 Vegetarian" : "🍗 Non-Vegetarian"}
      </p>

      {recipe.tags && recipe.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {recipe.tags.map((tag, idx) => (
            <span key={idx} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
              {tag}
            </span>
          ))}
        </div>
      )}

      <Link
        to={`/recipe/${recipe._id}`}
        className="inline-block mt-3 text-blue-600 hover:underline"
      >
        View Details →
      </Link>
    </div>
  );
};

export default RecipeCard;
