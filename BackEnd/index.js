import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import path from "path";
import { fileURLToPath } from "url";
import { connectToDB, getDB } from "./DataBase/Database.js";
import visitorsRoutes from "./routes/visitors.js";

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET;

app.use(cors());
app.use(express.json());

// Serve frontend static files
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
// const clientPath = path.join(__dirname, "../FrontEnd/dist");

// app.use(express.static(clientPath));

// === API ROUTES ===

app.post("/login", async (req, res) => {
  try {
    const { name, password, type } = req.body;
    const db = getDB();

    const user = await db.collection(`${type}DB`).findOne({ name, password });
    if (!user) return res.status(401).json({ msg: "Invalid credentials" });

    const token = jwt.sign(
      {
        name: user.name,
        role: type,
        id: user._id.toString() // Ensure ID is included
      },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );


    res.status(200).json({ msg: "Login successful", token });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// === Protected Visitor Routes ===
app.use("/visitors", visitorsRoutes);

// === Catch-all route for React Router (Express 5 syntax still accepts *) ===
// app.get("*", (req, res) => {
//   res.sendFile(path.join(clientPath, "index.html"));
// });

// === Start Server After DB Connection ===
connectToDB().then(() => {
  app.listen(PORT, () => {
    console.log(` Server running at http://localhost:${PORT}`);
  });
});
