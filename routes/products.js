const express = require("express");
const router = express.Router();
const db = require("../db");

// CREATE product (Admin only ideally, but public for now)
router.post("/", (req, res) => {
  const { name, description, price, image } = req.body;

  if (!name || !description || !price) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (isNaN(price)) {
    return res.status(400).json({ message: "Price must be a number" });
  }

  const sql = `INSERT INTO products (name, description, price, image) VALUES (?, ?, ?, ?)`;
  const params = [name, description, price, image || ""];

  db.run(sql, params, function (err) {
    if (err) {
      console.error("Error inserting product:", err.message);
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({
      message: "Product created successfully",
      productId: this.lastID,
    });
  });
});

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