const express = require("express");
const router = express.Router();

const {
  explainRecipe,
  suggestRecipe
} = require("../controllers/aiController");

// Explain existing recipe
router.post("/explain", explainRecipe);

// Suggest recipe based on ingredients
router.post("/suggest", suggestRecipe);

module.exports = router;
