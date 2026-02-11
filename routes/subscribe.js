const express = require("express");
const router = express.Router();
const db = require("../db");

// POST subscription (DB-backed)
router.post("/", (req, res) => {
    const { email, plan } = req.body;

    if (!email) {
        return res.status(400).json({
            message: "Email is required",
        });
    }

    const subscriptionPlan = plan || "Standard";

    db.run(
        `
    INSERT INTO subscriptions (email, plan)
    VALUES (?, ?)
    `,
        [email, subscriptionPlan],
        function (err) {
            if (err) {
                console.error("Subscription DB error:", err.message);
                return res.status(500).json({ error: err.message });
            }

            res.status(201).json({
                message: "Subscription saved successfully",
                subscriptionId: this.lastID,
            });
        }
    );
});

// GET subscriptions (for verification/demo)
router.get("/", (req, res) => {
    db.all("SELECT * FROM subscriptions", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

module.exports = router;
