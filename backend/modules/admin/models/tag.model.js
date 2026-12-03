import mongoose from "mongoose";

const TagSchema = new mongoose.Schema(
  {
    tag_name: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: Number,
      enum: [0, 1],
      default: 1,
    },
  },
  {
    timestamps: true,
  }
);

const Tag = mongoose.model("Tag", TagSchema);
export default Tag;
