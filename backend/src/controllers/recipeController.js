const Recipe = require("../models/Recipe");

// GET all recipes
const getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.json(recipes);
  } catch (error) {
    console.error("Get All Recipes Error:", error.message);
    res.status(500).json({ message: "Failed to fetch recipes", error: error.message });
  }
};

// GET recipe by ID
const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }
    res.json(recipe);
  } catch (error) {
    console.error("Get Recipe By ID Error:", error.message);
    res.status(500).json({ message: "Error fetching recipe", error: error.message });
  }
};

// SEARCH recipes with multiple filters
const searchRecipes = async (req, res) => {
  try {
    const { cuisine, ingredient, veg, maxTime, tags, search } = req.query;

    let query = {};

    // General search (searches in name, cuisine, ingredients)
    if (search && search.trim()) {
      const searchRegex = { $regex: search, $options: "i" };
      query.$or = [
        { name: searchRegex },
        { cuisine: searchRegex },
        { ingredients: searchRegex }
      ];
    }

    // Cuisine filter (partial match)
    if (cuisine && cuisine.trim()) {
      query.cuisine = { $regex: cuisine, $options: "i" };
    }

    // Vegetarian filter
    if (veg !== undefined) {
      query.isVegetarian = veg === "true";
    }

    // Ingredient filter (partial match in array)
    if (ingredient && ingredient.trim()) {
      query.ingredients = { $regex: ingredient, $options: "i" };
    }

    // Max preparation time filter
    if (maxTime) {
      query.prepTimeMinutes = { $lte: Number(maxTime) };
    }

    // Tags filter
    if (tags) {
      query.tags = { $in: [tags] };
    }

    const recipes = await Recipe.find(query);
    res.json(recipes);
  } catch (error) {
    console.error("Search Recipes Error:", error.message);
    res.status(500).json({
      message: "Search failed",
      error: error.message
    });
  }
};


module.exports = {
  getAllRecipes,
  getRecipeById,
  searchRecipes
};
