const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

// Middleware
app.use(express.json());
app.use(cors()); // Allows frontend to talk to backend

// Database connection
const pool = new Pool({
    user: "c18eno",
    host: "localhost",
    database: "c18eno_db",
    password: "Onsdag11",
    port: 5432,
});

// API to fetch users
app.get("/users", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM users");
        res.json(result.rows); // Send JSON data to React frontend
    } catch (err) {
        console.error(err);
        res.status(500).send("Error fetching users");
    }
});

// API to add a new user
app.post("/add-user", async (req, res) => {
    const { name, email } = req.body;
    try {
        const result = await pool.query(
            "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
            [name, email]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error inserting user");
    }
});

const PORT = 5000; // Change backend port to avoid conflict with React
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
