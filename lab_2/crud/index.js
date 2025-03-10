require("dotenv").config();
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { Pool } = require("pg");
const path = require("path");
const fs = require("fs");
// user auth
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const app = express();
app.use(express.json());
app.use(cors());

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASS,
    port: process.env.DB_PORT,
});

pool.connect()
    .then(() => console.log("Connected to PostgreSQL database: " + process.env.DB_NAME))
    .catch(err => console.error("Database connection error:", err));

const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});
const upload = multer({ storage });

app.use("/uploads", express.static("uploads"));

app.post("/register", async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required." });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await pool.query("INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id, username", [username, hashedPassword]);
        res.json({ message: "User registered successfully!", user: result.rows[0] });
    } catch (error) {
        console.error("Error registering user:", error);
        res.status(500).json({ error: "Failed to register user." });
    }
});

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({ error: "Access denied. No token provided." });
    }

    jwt.verify(token, "SECRET_KEY", (err, user) => {
        if (err) return res.status(403).json({ error: "Invalid token." });
        req.user = user;
        next();
    });
};


app.post("/login", async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: "Username and password are required." });
    }

    try {
        const result = await pool.query("SELECT * FROM users WHERE username = $1", [username]);

        if (result.rows.length === 0) {
            return res.status(401).json({ error: "Invalid username or password." });
        }

        const user = result.rows[0];
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({ error: "Invalid username or password." });
        }

        const token = jwt.sign({ userId: user.id, username: user.username }, "SECRET_KEY", { expiresIn: "1h" });
        res.json({ message: "Login successful!", token });
    } catch (error) {
        console.error("❌ Error logging in:", error);
        res.status(500).json({ error: "Failed to log in." });
    }
});




app.post("/albums", authenticateToken, async (req, res) => {
    const { name } = req.body;
    const userId = req.user.userId;

    try {
        const result = await pool.query("INSERT INTO albums (name, user_id) VALUES ($1, $2) RETURNING *", [name, userId]);
        res.json(result.rows[0]);
    } catch (error) {
        console.error("Error creating album:", error);
        res.status(500).send("Failed to create album");
    }
});



app.get("/albums", authenticateToken, async (req, res) => {
    try {
        const userId = req.user.userId;
        const result = await pool.query("SELECT * FROM albums WHERE user_id = $1", [userId]);
        res.json(result.rows);
    } catch (error) {
        console.error("Error fetching albums:", error);
        res.status(500).send("Failed to fetch albums");
    }
});


app.put("/photos/:photoId", async (req, res) => {
    const { photoId } = req.params;
    const { newDescription } = req.body;

    if (!newDescription) {
        return res.status(400).json({ error: "Description cannot be empty." });
    }

    try {
        await pool.query("UPDATE photos SET description = $1 WHERE id = $2", [newDescription, photoId]);
        res.json({ message: "Photo description updated successfully." });
    } catch (error) {
        console.error("Error updating photo description:", error);
        res.status(500).json({ error: "Failed to update photo description." });
    }
});

app.post("/photos", authenticateToken, upload.single("photo"), async (req, res) => {
    console.log("Upload request received");

    const { album_id, description } = req.body;
    const userId = req.user.userId;

    if (!req.file) {
        console.error("No file received!");
        return res.status(400).json({ error: "No file uploaded" });
    }

    const url = `/uploads/${req.file.filename}`;

    try {
        const albumResult = await pool.query("SELECT name FROM albums WHERE id = $1 AND user_id = $2", [album_id, userId]);
        if (albumResult.rows.length === 0) {
            return res.status(404).json({ error: "Album not found or does not belong to you" });
        }

        const tag = albumResult.rows[0].name.toLowerCase();

        const result = await pool.query(
            "INSERT INTO photos (album_id, url, tag, description, user_id) VALUES ($1, $2, $3, $4, $5) RETURNING *",
            [album_id, url, tag, description, userId]
        );

        console.log("✅ Photo uploaded with description:", description);
        res.json(result.rows[0]);
    } catch (error) {
        console.error("Error saving photo to database:", error);
        res.status(500).json({ error: "Failed to save photo" });
    }
});


app.get("/photos/:album_id", authenticateToken, async (req, res) => {
    const { album_id } = req.params;
    const userId = req.user.userId;

    try {
        const result = await pool.query("SELECT * FROM photos WHERE album_id = $1 AND user_id = $2", [album_id, userId]);
        res.json(result.rows);
    } catch (error) {
        console.error("Error fetching photos:", error);
        res.status(500).send("Failed to fetch photos");
    }
});


app.delete("/photos/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const result = await pool.query("SELECT url FROM photos WHERE id = $1", [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Photo not found." });
        }

        const photoPath = path.join(__dirname, result.rows[0].url);

        await pool.query("DELETE FROM photos WHERE id = $1", [id]);

        fs.unlink(photoPath, (err) => {
            if (err) {
                console.error("Error deleting file:", err);
            } else {
                console.log("Photo file deleted successfully:", photoPath);
            }
        });

        res.json({ message: "Photo deleted successfully." });
    } catch (error) {
        console.error("Error deleting photo:", error);
        res.status(500).json({ error: "Failed to delete photo." });
    }
});

app.delete("/albums/:albumId", authenticateToken, async (req, res) => {
    const { albumId } = req.params;
    const userId = req.user.userId;

    try {

        const albumCheck = await pool.query("SELECT * FROM albums WHERE id = $1 AND user_id = $2", [albumId, userId]);
        if (albumCheck.rows.length === 0) {
            return res.status(403).json({ error: "You do not have permission to delete this album" });
        }

        await pool.query("DELETE FROM photos WHERE album_id = $1", [albumId]);

        await pool.query("DELETE FROM albums WHERE id = $1", [albumId]);

        res.json({ message: "Album and all photos deleted successfully." });
    } catch (error) {
        console.error("Error deleting album:", error);
        res.status(500).json({ error: "Failed to delete album." });
    }
});


app.delete("/albums/:albumId/force", async (req, res) => {
    const { albumId } = req.params;

    try {
        await pool.query("DELETE FROM photos WHERE album_id = $1", [albumId]);

        await pool.query("DELETE FROM albums WHERE id = $1", [albumId]);

        res.json({ message: "Album and all photos deleted successfully." });
    } catch (error) {
        console.error("Error force deleting album:", error);
        res.status(500).json({ error: "Failed to delete album and photos." });
    }
});

app.put("/albums/:albumId", async (req, res) => {
    const { albumId } = req.params;
    const { newName } = req.body;

    console.log(`Rename Request: Album ID=${albumId}, New Name=${newName}`);

    if (!newName || newName.trim() === "") {
        return res.status(400).json({ error: "Album name cannot be empty." });
    }

    try {
        const result = await pool.query("UPDATE albums SET name = $1 WHERE id = $2 RETURNING *", [newName, albumId]);

        if (result.rowCount === 0) {
            return res.status(404).json({ error: "Album not found." });
        }

        console.log("Album Renamed:", result.rows[0]);
        res.json({ message: "Album name updated successfully.", album: result.rows[0] });
    } catch (error) {
        console.error("Error updating album name:", error);
        res.status(500).json({ error: "Failed to update album name." });
    }
});




const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
