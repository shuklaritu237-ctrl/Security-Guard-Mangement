import express from "express";
import { verifyToken, checkRole } from "../Middleware/Auth.js";
import { getDB } from "../DataBase/Database.js";


const router = express.Router();

router.get("/flatDetail", verifyToken, checkRole(["Admin", "Guard"]), async(req, res) => {
  const db = getDB();
  const Residents = await db.collection(`ResidentsDB`).aggregate([
    {
      $group: {
        _id: "$block",
        flats: { $push: "$flatNumber" }
      }
    },
    {
      $project: {
        _id: 0,
        block: "$_id",
        flats: 1
      }
    },
    {
      $sort: { block: 1 }
    }
  ]).toArray();

  res.json(Residents);
});

router.post("/Add", async (req, res) => {
  try {
    const { name, phone, block, flat, time, date, image } = req.body;
    const db = getDB();
    await db.collection('VisitorsDB').insertOne({ name, phone, block, flat, time, date });
    res.status(200).json({ msg: "Visitor added" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

router.get('/Details', verifyToken, checkRole(["Admin"]) , async(req, res) => {
  const db = getDB();
  const Visitors = await db.collection(`VisitorsDB`).aggregate([
    {$project: { _id:0}}
  ]).toArray();
  res.json(Visitors)
} )

export default router;
