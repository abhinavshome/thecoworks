import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import adminModel from "../models/admin.model.js";

const jwtSecret = process.env.JWT_SECRET || "ThisisSecretKeySkyezFromBackend";

class AdminService {
  async createAdmin({ name, email, mobile, password, role_id, permissions }) {
    try {
      const existingAdmin = await adminModel.findOne({ email });
      if (existingAdmin) {
        return { success: false, message: "Email already registered!" };
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newAdmin = new adminModel({
        name,
        email,
        mobile: mobile || "",
        password: hashedPassword,
        role_id: role_id || 2,
        permissions: {
          blogs: permissions?.blogs ?? false,
          listing: permissions?.listing ?? false,
        },
      });

      await newAdmin.save();

      return { success: true, message: "Sub Admin created successfully" };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong",
        error: error.message,
      };
    }
  }

  async loginAdmin({ email, password }) {
    try {
      const admin = await adminModel.findOne({ email });
      if (!admin) {
        return { success: false, message: "Invalid Email or Password!" };
      }

      if (admin.status === 0) {
        return {
          success: false,
          message:
            "Your account has been suspended. Please contact the administrator.",
        };
      }

      const isMatch = await bcrypt.compare(password, admin.password);
      if (!isMatch) {
        return { success: false, message: "Invalid Email or Password" };
      }

      const token = jwt.sign(
        { id: admin._id, role_id: admin.role_id },
        jwtSecret,
        { expiresIn: "15d" },
      );

      return { success: true, message: "Login successfully!", token };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong",
        error: error.message,
      };
    }
  }

  async getAdmin() {
    try {
      const data = await adminModel
        .find({ role_id: { $ne: 1 } })
        .select("-password")
        .sort({ createdAt: -1 });
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong",
        error: error.message,
      };
    }
  }

  async getAdminById(id) {
    try {
      const admin = await adminModel.findById(id).select("-password");
      if (!admin) {
        return { success: false, message: "Admin not found!" };
      }
      return { success: true, data: admin };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong",
        error: error.message,
      };
    }
  }

  async updateAdmin(
    id,
    { name, email, mobile, password, status, permissions },
  ) {
    try {
      const admin = await adminModel.findById(id);
      if (!admin) {
        return { success: false, message: "Admin not found!" };
      }

      if (name !== undefined) admin.name = name;
      if (email !== undefined) admin.email = email;
      if (mobile !== undefined) admin.mobile = mobile;
      if (status !== undefined) admin.status = status;
      if (permissions !== undefined) {
        admin.permissions = {
          blogs: permissions.blogs ?? admin.permissions.blogs,
          listing: permissions.listing ?? admin.permissions.listing,
        };
      }
      if (password && password.trim()) {
        admin.password = await bcrypt.hash(password, 10);
      }

      await admin.save();
      return { success: true, message: "Admin updated successfully" };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong",
        error: error.message,
      };
    }
  }

  async deleteAdmin(id) {
    try {
      const admin = await adminModel.findById(id);
      if (!admin) {
        return { success: false, message: "Admin not found!" };
      }
      await adminModel.deleteOne({ _id: id });
      return { success: true, message: "Admin deleted successfully" };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  async verifyAdminStatus(id) {
    try {
      const admin = await adminModel
        .findById(id)
        .select("name email mobile role_id status permissions");
      if (!admin) {
        return {
          success: false,
          message: "Admin not found",
          code: "NOT_FOUND",
        };
      }
      if (admin.status === 0) {
        return {
          success: false,
          message: "Account suspended",
          code: "SUSPENDED",
        };
      }
      return { success: true, data: admin };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong",
        error: error.message,
      };
    }
  }
}

export default new AdminService();
