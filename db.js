const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.resolve(__dirname, "urbanharvest.db");

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("Error opening database " + err.message);
    } else {
        console.log("Connected to the SQLite database.");
    }


});

db.serialize(() => {
    // Products table
    db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      price REAL NOT NULL,
      category TEXT,
      image TEXT
    )
  `);

    // Subscriptions table
    db.run(`
    CREATE TABLE IF NOT EXISTS subscriptions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL,
      plan TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

    // Bookings table
    db.run(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      date DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (product_id) REFERENCES products(id)
    )
  `);

    db.get("SELECT COUNT(*) AS count FROM products", (err, row) => {
        if (err) {
            console.error("Seed check failed:", err.message);
            return;
        }

        if (row.count === 0) {
            console.log("Seeding products table...");

            const stmt = db.prepare(`
        INSERT INTO products (name, description, price, category, image)
        VALUES (?, ?, ?, ?, ?)
      `);

            stmt.run(
                "Eco Starter Box",
                "A starter kit for sustainable urban living.",
                29.99,
                "Products",
                "/anna-oliinyk-nCPpMv69m1s-unsplash.jpg"
            );

            stmt.run(
                "Urban Garden Kit",
                "Everything you need to grow herbs at home.",
                49.99,
                "Products",
                "/d45ecae2-cce2-409c-8cae-2b5fc7f9cdf1.jpg"
            );

            stmt.run(
                "Reusable Essentials Pack",
                "Eco-friendly everyday reusable items.",
                19.99,
                "Products",
                "/6435277d-5a78-4b97-be61-a4f201a548bf.jpg"
            );

            stmt.finalize();
        }
    });
});

module.exports = db;