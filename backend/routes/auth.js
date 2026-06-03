import express from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Employee from "../models/Employee.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { UserName, Password, EmployeeID } = req.body;

    if (!UserName || !Password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    if (Password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const existingUser = await User.findOne({ UserName });
    if (existingUser) {
      return res.status(400).json({ message: "Username already exists" });
    }

    if (EmployeeID) {
      const employee = await Employee.findById(EmployeeID);
      if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
      }
      const existingAccount = await User.findOne({ EmployeeID });
      if (existingAccount) {
        return res.status(400).json({ message: "This employee already has a user account" });
      }
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(Password, salt);

    const user = await User.create({
      UserName,
      Password: hashedPassword,
      ...(EmployeeID && { EmployeeID }),
    });

    const populated = await User.findById(user._id)
      .select("-Password")
      .populate({
        path: "EmployeeID",
        select: "EmpFirstName EmpLastName EmpEmail",
      });

    res.status(201).json({ message: "Registration successful", user: populated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { UserName, Password } = req.body;

    const user = await User.findOne({ UserName }).populate({
      path: "EmployeeID",
      select: "EmpFirstName EmpLastName EmpEmail EmpTelephone EmpAddress",
    });

    if (!user) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const isMatch = await bcrypt.compare(Password, user.Password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    req.session.userId = user._id;
    req.session.userName = user.UserName;

    res.json({
      message: "Login successful",
      user: {
        _id: user._id,
        UserName: user.UserName,
        EmployeeID: user.EmployeeID,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ message: "Logout failed" });
    res.clearCookie("connect.sid");
    res.json({ message: "Logout successful" });
  });
});

router.get("/me", async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }
    const user = await User.findById(req.session.userId)
      .select("-Password")
      .populate({
        path: "EmployeeID",
        select: "EmpFirstName EmpLastName EmpEmail EmpTelephone EmpAddress EmpGender EmpDateOfBirth EmpHireDate EmpStatus",
      });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/check", (req, res) => {
  if (req.session.userId) {
    res.json({ authenticated: true, userName: req.session.userName });
  } else {
    res.json({ authenticated: false });
  }
});

export default router;
