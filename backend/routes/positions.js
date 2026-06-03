import express from "express";
import Position from "../models/Position.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const positions = await Position.find().sort({ createdAt: -1 });
    res.json(positions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const position = await Position.findById(req.params.id);
    if (!position) return res.status(404).json({ message: "Position not found" });
    res.json(position);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const position = await Position.create({
      PosName: req.body.PosName,
      RequiredQualification: req.body.RequiredQualification,
    });
    res.status(201).json(position);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const position = await Position.findByIdAndUpdate(
      req.params.id,
      { PosName: req.body.PosName, RequiredQualification: req.body.RequiredQualification },
      { new: true, runValidators: true }
    );
    if (!position) return res.status(404).json({ message: "Position not found" });
    res.json(position);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const position = await Position.findByIdAndDelete(req.params.id);
    if (!position) return res.status(404).json({ message: "Position not found" });
    res.json({ message: "Position deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
