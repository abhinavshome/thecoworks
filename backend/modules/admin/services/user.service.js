import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { createUserSendEmail } from "../../../utils/sendEmail.js"; // <-- import here
import userModel from "../models/user.model.js";

const jwtSecret = process.env.JWT_SECRET1 || "ThisisSecretKeySkyezFromFrontend";

class UserService {
  async createUser({ name, email, phone, password, city }) {
    try {
      const existingUser = await userModel.findOne({ email });
      if (existingUser) {
        return {
          success: false,
          message: "Email already registered!",
        };
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = new userModel({
        name,
        email,
        phone,
        password: hashedPassword,
        city,
      });

      await newUser.save();

      const token = jwt.sign(
        { id: newUser._id, phone: newUser.phone },
        jwtSecret,
        { expiresIn: "15d" }
      );

      // ✅ Call sendEmail utility
      await createUserSendEmail({
        to: email,
        subject: "Your Account Has Been Created 🎉",
        html: `
          <h2>Welcome, ${name}!</h2>
          <p>Your account has been created successfully.</p>
          <p><b>Email:</b> ${email}</p>
          <p><b>Password:</b> ${password}</p>
          <p>You can now log in and start using our platform.</p>
          <p>Regards,<br/>Skyez Team</p>
        `,
      });

      return {
        success: true,
        message: "User created successfully",
        token,
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong",
        error: error.message,
      };
    }
  }

  async loginUser({ email, password }) {
    try {
      if (!email || !password) {
        return {
          success: false,
          message: "Email and password are required!",
        };
      }

      const user = await userModel.findOne({ email });
      if (!user) {
        return {
          success: false,
          message: "Invalid Email or Password!",
        };
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return {
          success: false,
          message: "Invalid Email or Password!",
        };
      }

      const token = jwt.sign({ id: user._id, phone: user.phone }, jwtSecret, {
        expiresIn: "15d",
      });

      return {
        success: true,
        message: "Login successful",
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          city: user.city,
        },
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
      const users = await userModel.find({ status: 1 }).sort({ createdAt: -1 });

      if (!users.length) {
        return {
          success: false,
          message: "No users found",
          data: [],
        };
      }

      return {
        success: true,
        message: "Users fetched successfully",
        data: users.map((user) => ({
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          city: user.city,
          status:user?.status,
        })),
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

export default new UserService();
