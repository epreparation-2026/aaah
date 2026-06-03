import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Employee from "../models/Employee.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const users = await User.find()
      .select("-Password")
      .populate({
        path: "EmployeeID",
        select: "EmpFirstName EmpLastName EmpEmail",
      })
      .sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select("-Password")
      .populate({
        path: "EmployeeID",
        select: "EmpFirstName EmpLastName EmpEmail",
      });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { UserName, Password, EmployeeID } = req.body;

    const employee = await Employee.findById(EmployeeID);
    if (!employee) return res.status(404).json({ message: "Employee not found" });

    const existingUser = await User.findOne({ UserName });
    if (existingUser) return res.status(400).json({ message: "Username already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(Password, salt);

    const user = await User.create({
      UserName,
      Password: hashedPassword,
      EmployeeID,
    });

    const populated = await User.findById(user._id)
      .select("-Password")
      .populate({
        path: "EmployeeID",
        select: "EmpFirstName EmpLastName EmpEmail",
      });

    res.status(201).json(populated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updateData = {};
    if (req.body.UserName) updateData.UserName = req.body.UserName;
    if (req.body.EmployeeID) updateData.EmployeeID = req.body.EmployeeID;
    if (req.body.Password) {
      const salt = await bcrypt.genSalt(10);
      updateData.Password = await bcrypt.hash(req.body.Password, salt);
    }

    const user = await User.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    })
      .select("-Password")
      .populate({
        path: "EmployeeID",
        select: "EmpFirstName EmpLastName EmpEmail",
      });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
