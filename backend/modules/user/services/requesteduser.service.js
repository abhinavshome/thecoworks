import { createRequestedUserSendEmail } from "../../../utils/sendEmail.js"; // <-- import here
import userModel from "../models/requesteduser.model.js";

class RequestedUserService {
  async createRequestedUser({
    type_establishment,
    name_establishment,
    ownership_type,
    name,
    email,
    phone,
    city,
  }) {
    try {
      const existingUser = await userModel.findOne({ email });
      if (existingUser) {
        return {
          success: false,
          message: "Email already registered!",
        };
      }

      const newUser = new userModel({
        type_establishment,
        name_establishment,
        ownership_type,
        name,
        email,
        phone,
        city,
      });

      await newUser.save();

      // ✅ Call sendEmail utility
      await createRequestedUserSendEmail({
        to: email,
        subject: "We’ve Received Your Enquiry ✅",
        html: `
    <h2 style="font-family: Arial, sans-serif; color: #333;">Hello ${name},</h2>
    <p style="font-size: 16px; color: #555;">
      Thank you for reaching out to us! 🎉 
    </p>
    <p style="font-size: 16px; color: #555;">
      We have received your enquiry and one of our team members will connect with you shortly.  
    </p>
    <p style="font-size: 16px; color: #555;">
      <b>Your Details:</b><br/>
      <b>Name:</b> ${name}<br/>
      <b>Email:</b> ${email}<br/>
      <b>Phone:</b> ${phone || "Not provided"}<br/>
    </p>
    <p style="font-size: 16px; color: #555;">
      We appreciate your interest and will get back to you within the next 24 hours.
    </p>
    <p style="font-size: 16px; color: #555;">
      Regards,<br/>
      <b>Skyez Team</b>
    </p>
  `,
      });

      return {
        success: true,
        message: "User created successfully",
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong",
        error: error.message,
      };
    }
  }

  async getUser() {
    try {
      const data = await userModel.find({ status: 1 }).sort({ createdAt: -1 });
      return {
        success: true,
        data,
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong",
        error: error.message,
      };
    }
  }

  async deleteUser(id) {
    try {
      const users = await userModel.findById(id);
      if (!users) {
        return {
          success: false,
          message: "User not found!",
        };
      }
      await userModel.deleteOne({ _id: id });
      return {
        success: true,
        message: "User deleted successfully",
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }
}

export default new RequestedUserService();
