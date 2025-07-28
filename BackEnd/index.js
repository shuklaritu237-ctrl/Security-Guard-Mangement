import { fileURLToPath } from "url";
import path from "path";
import express from "express";
import cors from "cors";
import { connectToDB, getDB } from "./DataBase/AdminDB.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Connect to DB before starting the server
connectToDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
// const clientPath = path.join(__dirname, "../FrontEnd");

// app.get("/", (req, res) => {
//     res.sendFile(path.join(clientPath, "index.html"));
// });

app.post("/login", async (req, res) => {
  try {
    const { name, password, type } = req.body;
    console.log("Incoming request:", { name, password, type });
    const db = getDB();
    let user;
    if (type === 'Admin') user = await db.collection("AdminDB").findOne({ name, password });
    else user = await db.collection('GuardDB').findOne({ name, password });

    if (user) {
      res.status(200).json({ msg: "Login successful", user });
    } else {
      res.status(401).json({ msg: "Invalid credentials" });
    }
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

app.post('/visitors/Add', async (req, res) => {
  try {
    const { name, phone_number, flat_number, time, date, image } = req.body;
    console.log(name, phone_number, flat_number, time, date, image);
    res.status(200).json({ msg: 'Visitors added' });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
}) 