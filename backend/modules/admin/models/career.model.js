import mongoose from "mongoose";

const CareerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      required: true,
    },
    salary: {
      type: String,
      required: true,
    },
    jd: {
      type: String,
      required: String,
    },
    requirement: {
      type: [String],
      required: true,
    },
    responsibility: {
      type: [String],
      required: String,
    },
    department: {
      type: Number,
      required: true,
    },
    status: {
      type: Number,
      enum: [0, 1],
      default: 1,
    },
  },
  { timestamps: true }
);

const Career = mongoose.model("Career", CareerSchema);
export default Career;
