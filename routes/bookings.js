const express = require("express");
const router = express.Router();
const db = require("../db");

// POST booking
router.post("/", (req, res) => {
  const { product_id, name, email } = req.body;

  // Validation (important for marks)
  if (!product_id || !name || !email) {
    return res.status(400).json({
      message: "Missing required booking fields",
    });
  }

  db.run(
    `
    INSERT INTO bookings (product_id, name, email)
    VALUES (?, ?, ?)
    `,
    [product_id, name, email],
    function (err) {
      if (err) {
        console.error("DB insert error:", err.message);
        return res.status(500).json({ error: err.message });
      }

      res.status(201).json({
        message: "Booking saved successfully",
        bookingId: this.lastID,
      });
    }
  );
});

// GET all bookings
router.get("/", (req, res) => {
  db.all("SELECT * FROM bookings", [], (err, rows) => {
    if (err) {
      console.error("Error fetching bookings:", err.message);
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

module.exports = router;
