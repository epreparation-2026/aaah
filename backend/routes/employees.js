import express from "express";
import Employee from "../models/Employee.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};
    if (search) {
      query = {
        $or: [
          { EmpFirstName: { $regex: search, $options: "i" } },
          { EmpLastName: { $regex: search, $options: "i" } },
          { EmpEmail: { $regex: search, $options: "i" } },
        ],
      };
    }
    const employees = await Employee.find(query)
      .populate("DepartmentID", "DepartName")
      .populate("PositionID", "PosName")
      .sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/status-report", async (req, res) => {
  try {
    const employees = await Employee.find({ EmpStatus: "On Leave" })
      .populate("DepartmentID", "DepartName")
      .populate("PositionID", "PosName")
      .sort({ createdAt: -1 });

    const grouped = {};
    for (const emp of employees) {
      const deptName = emp.DepartmentID?.DepartName || "Unknown";
      if (!grouped[deptName]) grouped[deptName] = [];
      grouped[deptName].push(emp);
    }

    res.json({ employees, grouped, total: employees.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id)
      .populate("DepartmentID", "DepartName")
      .populate("PositionID", "PosName");
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const employee = await Employee.create(req.body);
    const populated = await Employee.findById(employee._id)
      .populate("DepartmentID", "DepartName")
      .populate("PositionID", "PosName");
    res.status(201).json(populated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate("DepartmentID", "DepartName")
      .populate("PositionID", "PosName");
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json(employee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
