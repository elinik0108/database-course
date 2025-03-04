require("dotenv").config();
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { Pool } = require("pg");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());


//creds
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASS,
    port: process.env.DB_PORT,
});

pool.connect()
    .then(() => console.log("Connected to database: " + process.env.DB_NAME))
    .catch(err => console.error("could not connect to database:", err));

const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});
const upload = multer({ storage });

app.use("/uploads", express.static("uploads"));

app.post("/albums", async (req, res) => {
    const { name } = req.body;
    try {
        const result = await pool.query("INSERT INTO albums (name) VALUES ($1) RETURNING *", [name]);
        res.json(result.rows[0]);
    } catch (error) {
        console.error("error:", error);
        res.status(500).send("album creation failed");
    }
});

app.get("/albums", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM albums");
        res.json(result.rows);
    } catch (error) {
        console.error("fetch album error:", error);
        res.status(500).send("error");
    }
});

app.post("/photos", upload.single("photo"), async (req, res) => {
    console.log("uppload");

    const { album_id, description } = req.body;

    if (!req.file) {
        console.error("No file received!");
        return res.status(400).json({ error: "No file uploaded" });
    }

    const url = `/uploads/${req.file.filename}`;

    try {
        const albRes = await pool.query("SELECT name FROM albums WHERE id = $1", [album_id]);
        if (albRes.rows.length === 0) {
            return res.status(404).json({ error: "Album not found" });
        }

        const albumName = albRes.rows[0].name;
        const tag = albumName.toLowerCase();
        const result = await pool.query(
            "INSERT INTO photos (album_id, url, tag, description) VALUES ($1, $2, $3, $4) RETURNING *",
            [album_id, url, tag, description]
        );

        console.log("Photo uploaded with description:", description);
        res.json(result.rows[0]);
    } catch (error) {
        console.error("error saving photo to database:", error);
        res.status(500).json({ error: "failed to save photo" });
    }
});

app.get("/photos/:album_id", async (req, res) => {
    const { album_id } = req.params;
    try {
        const result = await pool.query("SELECT * FROM photos WHERE album_id = $1", [album_id]);
        res.json(result.rows);
    } catch (error) {
        console.error("fetch album error:", error);
        res.status(500).send("error to get photos");
    }
});

app.delete("/photos/:id", async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query("DELETE FROM photos WHERE id = $1", [id]);
        res.json({ message: "Photo deleted!" });
    } catch (error) {
        console.error("delete error:", error);
        res.status(500).send("delete error");
    }
});

app.delete("/albums/:id", async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query("DELETE FROM albums WHERE id = $1", [id]);
        res.json({ message: "Album deleted!" });
    } catch (error) {
        console.error("delete error:", error);
        res.status(500).send("delete error");
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`running on http://localhost:${PORT}`));
