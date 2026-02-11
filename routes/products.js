const express = require("express");
const router = express.Router();
const db = require("../db");

//get all products
router.get("/", (req, res) => {
  console.log("GET /api/products called");
  db.all("SELECT * FROM products", [], (err, rows) => {
    if (err) {
      console.error("Error fetching products:", err.message);
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

//from single id
router.get("/:id", (req, res) => {
  const id = req.params.id;
  db.get("SELECT * FROM products WHERE id = ?", [id], (err, row) => {
    if (err) {
      console.error("Error fetching product:", err.message);
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      return res.status(404).json({ message: "error couldnt fetch product" });
    }
    res.json(row);
  });
});

module.exports = router;