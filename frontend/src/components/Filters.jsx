import { useState } from "react";
import API from "../services/api";

const Filters = ({ setFilters }) => {
  const [aiIngredients, setAiIngredients] = useState("");
  const [aiSuggestion, setAiSuggestion] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => {
      const newFilters = { ...prev };
      if (value === "" || value === null || value === undefined) {
        delete newFilters[name];
      } else {
        newFilters[name] = value;
      }
      return newFilters;
    });
  };

  const handleAISuggest = async () => {
    if (!aiIngredients.trim()) {
      alert("Please enter ingredients");
      return;
    }

    setLoading(true);
    try {
      const ingredientsArray = aiIngredients.split(",").map(i => i.trim());
      const response = await API.post("/ai/suggest", { ingredients: ingredientsArray });
      setAiSuggestion(response.data.suggestion);
    } catch (error) {
      console.error("AI Suggest Error:", error);
      alert("Failed to get AI suggestion. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative">
          <svg 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            name="ingredient"
            placeholder="Ingredient"
            onChange={handleChange}
            className="border p-2 pl-10 rounded w-full"
          />
        </div>

        <select name="cuisine" onChange={handleChange} className="border p-2 rounded">
          <option value="">All Cuisines</option>
          <option value="Indian">Indian</option>
          <option value="Chinese">Chinese</option>
          <option value="Italian">Italian</option>
        </select>

        <select name="veg" onChange={handleChange} className="border p-2 rounded">
          <option value="">All</option>
          <option value="true">Vegetarian</option>
          <option value="false">Non-Vegetarian</option>
        </select>

        <input
          name="maxTime"
          type="number"
          placeholder="Max Prep Time"
          onChange={handleChange}
          className="border p-2 rounded"
        />
      </div>

      <hr className="my-6" />

      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-4">🤖 AI Recipe Suggestion</h3>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter ingredients (e.g., chicken, tomatoes, garlic)"
            value={aiIngredients}
            onChange={(e) => setAiIngredients(e.target.value)}
            className="flex-1 border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button 
            onClick={handleAISuggest} 
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium transition"
          >
            {loading ? "Getting Suggestion..." : "Get AI Suggestion"}
          </button>
        </div>

        {aiSuggestion && (
          <div className="mt-6 bg-blue-50/50 backdrop-blur-md p-6 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-lg mb-3">✨ AI Suggestion:</h4>
            <pre className="whitespace-pre-wrap text-gray-800 leading-relaxed">{aiSuggestion}</pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default Filters;
