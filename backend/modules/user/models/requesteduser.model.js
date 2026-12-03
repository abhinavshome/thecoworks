import mongoose from "mongoose";

const RequesteduserSchema = new mongoose.Schema(
  {
    type_establishment: {
      type: String,
      required: true,
      trim: true,
    },
    name_establishment: {
      type: String,
      required: true,
      trim: true,
    },
    ownership_type: {
      type: String,
      required: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    phone: {
      type: Number,
      required: true,
    },

    city: {
      type: String,
      required: true,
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

const Requesteduser = mongoose.model("Requesteduser", RequesteduserSchema);
export default Requesteduser;
