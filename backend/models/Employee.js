import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    EmpFirstName: {
      type: String,
      required: true,
      trim: true,
    },
    EmpLastName: {
      type: String,
      required: true,
      trim: true,
    },
    EmpGender: {
      type: String,
      required: true,
      enum: ["Male", "Female", "Other"],
    },
    EmpDateOfBirth: {
      type: Date,
      required: true,
    },
    EmpEmail: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    EmpTelephone: {
      type: String,
      required: true,
      trim: true,
    },
    EmpAddress: {
      type: String,
      trim: true,
    },
    EmpHireDate: {
      type: Date,
      required: true,
    },
    EmpStatus: {
      type: String,
      required: true,
      enum: ["On Leave", "Left", "Blacklisted", "Deceased", "On Mission"],
      default: "On Leave",
    },
    DepartmentID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },
    PositionID: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Position",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Employee", employeeSchema);
