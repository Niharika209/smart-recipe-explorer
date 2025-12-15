const express = require("express");
const router = express.Router();

const {
  getAllRecipes,
  getRecipeById,
  searchRecipes
} = require("../controllers/recipeController");

router.get("/", getAllRecipes);
router.get("/search", searchRecipes);
router.get("/:id", getRecipeById);

module.exports = router;
