import { useEffect, useState } from "react";
import API from "../services/api";
import RecipeCard from "../components/RecipeCard";
import Filters from "../components/Filters";
import foodBg from "../assets/food.jpg";

const RecipeList = () => {
  const [recipes, setRecipes] = useState([]);
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(false);

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      // Remove empty filter values
      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => value !== "" && value !== null && value !== undefined)
      );
      
      const res = await API.get("/recipes/search", { params: cleanFilters });
      setRecipes(res.data);
    } catch (error) {
      console.error("Error fetching recipes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, [filters]);

  return (
    <div className="min-h-screen p-6" style={{ backgroundImage: `url(${foodBg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
      <div className="max-w-2xl mx-auto mb-6">
        <div className="bg-white/60 backdrop-blur-md rounded-lg shadow p-4">
          <h1 className="text-3xl font-bold text-center">
            Smart Recipe Explorer 🍽️
          </h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto bg-white/60 backdrop-blur-md p-6 rounded-lg shadow">
        <Filters setFilters={setFilters} />

        {loading && <p className="text-center mt-4">Loading...</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecipeList;
