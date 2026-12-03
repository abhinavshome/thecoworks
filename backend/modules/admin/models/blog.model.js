import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema(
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
    image: {
      type: String,
      required: true,
    },
    short_description: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    schedule: {
      type: Date,
    },
    readTime: {
      type: String,
    },
    status: {
      type: Number,
      enum: [0, 1],
      default: 1,
    },
    meta_title: {
      type: String,
      trim: true,
    },
    meta_keywords: {
      type: [String],
      trim: true,
    },
    meta_description: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

const Blog = mongoose.model("Blog", BlogSchema);
export default Blog;
