import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: Number,
      enum: [0, 1],
      default: 0,
    },
    phone: {
      type: Number,
      required: true,
    },
    company_name:{
      type:String
    },
    team_size:{
      type:String
    },
    type: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      lowercase: true,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Contact = mongoose.model("Contact", ContactSchema);
export default Contact;
