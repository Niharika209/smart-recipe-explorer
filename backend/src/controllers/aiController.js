const axios = require("axios");

// 1️⃣ Explain recipe instructions
const explainRecipe = async (req, res) => {
  try {
    console.log("Groq Key Exists:", !!process.env.GROQ_API_KEY);
    const { instructions } = req.body;

    if (!instructions) {
      return res.status(400).json({ message: "Instructions are required" });
    }

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content: "You are a helpful cooking assistant. Explain recipes in very simple, beginner-friendly language."
          },
          {
            role: "user",
            content: `Explain these cooking instructions in simple steps: ${instructions}`
          }
        ],
        temperature: 0.5,
        max_tokens: 1024
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    res.json({
      explanation: response.data.choices[0].message.content
    });
  } catch (error) {
    console.error("AI Explain Error:", error.response?.data || error.message);
    res.status(500).json({ 
      message: "Failed to explain recipe",
      error: error.response?.data?.error?.message || error.message
    });
  }
};

// 2️⃣ Suggest recipe based on ingredients
const suggestRecipe = async (req, res) => {
  try {
    const { ingredients } = req.body;

    if (!ingredients || ingredients.length === 0) {
      return res.status(400).json({ message: "Ingredients are required" });
    }

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content: "You are a helpful chef. Suggest one complete recipe using the given ingredients. Include recipe name, ingredients with measurements, and step-by-step instructions."
          },
          {
            role: "user",
            content: `Suggest a recipe using these ingredients: ${ingredients.join(", ")}`
          }
        ],
        temperature: 0.7,
        max_tokens: 2048
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    res.json({
      suggestion: response.data.choices[0].message.content
    });
  } catch (error) {
    console.error("AI Suggest Error:", error.response?.data || error.message);
    res.status(500).json({ 
      message: "Failed to suggest recipe",
      error: error.response?.data?.error?.message || error.message
    });
  }
};

module.exports = {
  explainRecipe,
  suggestRecipe
};
