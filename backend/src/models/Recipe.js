const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    cuisine: String,
    isVegetarian: Boolean,
    prepTimeMinutes: Number,
    ingredients: [String],
    difficulty: String,
    instructions: String,
    tags: [String]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Recipe", recipeSchema);
