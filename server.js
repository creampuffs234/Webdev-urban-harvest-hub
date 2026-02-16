const express = require("express");
const cors = require("cors");
const db = require("./db");
const productRoutes = require("./routes/products");
const subscribeRoutes = require("./routes/subscribe");
const bookingRoutes = require("./routes/bookings");
const quoteRoutes = require("./routes/quotes");






const app = express();
const PORT = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());


// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

//  routing sources
app.use("/api/products", productRoutes);
app.use("/api/subscriptions", subscribeRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/quotes", quoteRoutes);




app.get("/", (req, res) => {
    res.send("Urban Harvest Hub API is running...");
});

  // starting sever the oriogin poin
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
});

// Global error handler
app.use((err, req, res, next) => {
    console.error("Unhandled Error:", err);
    res.status(500).json({ message: "Internal Server Error", error: err.message });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Internal server error" });
});
