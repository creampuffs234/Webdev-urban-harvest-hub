const express = require("express");
const axios = require("axios");
const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const response = await axios.get(
            "https://dummyjson.com/quotes/random",
            { timeout: 5000 }
        );

        res.json({
            success: true,
            source: "external",
            quote: response.data.quote,
            author: response.data.author
        });

    } catch (error) {
        console.error("Quote API error:", error.message);

        // fallback static quote
        res.json({
            success: false,
            source: "fallback",
            quote: "Sustainability begins with small daily actions.",
            author: "Urban Harvest Hub"
        });
    }
});

module.exports = router;
