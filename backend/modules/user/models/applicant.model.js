import mongoose from "mongoose";

const ApplicantSchema = new mongoose.Schema(
  {
    career_id: {
      type: mongoose.Schema.Types.ObjectId, // or String if job_id is not a reference
      required: true,
      ref: "career", // Optional: link to a Job model if you have one
    },
    department_id:{
        type:Number,
        required:true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
    },
    resume: {
      type: String, // This could be a file path or cloud URL
      required: true,
    },
    status: {
      type: Number,
      default: 0, // 1 = active, 0 = inactive
    },
  },
  { timestamps: true } // adds createdAt and updatedAt
);


const Applicant = mongoose.model("Applicant", ApplicantSchema);
export default Applicant;