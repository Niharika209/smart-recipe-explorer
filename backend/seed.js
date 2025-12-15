const mongoose = require("mongoose");
require("dotenv").config();
const Recipe = require("./src/models/Recipe");

const recipes = require("./mockRecipes.json");

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Recipe.deleteMany();
    await Recipe.insertMany(recipes);

    console.log("Mock recipes inserted successfully");
    process.exit();
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
};

seedDB();
