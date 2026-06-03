import mongoose from "mongoose";

const positionSchema = new mongoose.Schema(
  {
    PosName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    RequiredQualification: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Position", positionSchema);
