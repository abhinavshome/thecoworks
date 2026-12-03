import BacklinkModel from "../models/backlink.model.js";

class BacklinkService {
  // ✅ Create new backlink
  async createBacklink({ name, url }) {
    try {
      const newBacklink = new BacklinkModel({ name, url });
      const savedBacklink = await newBacklink.save();
      return {
        success: true,
        message: "Backlink added successfully!",
        data: savedBacklink,
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  // ✅ Get paginated + searched backlinks
  async getBacklinks(page = 1, limit = 20) {
    try {
      const skip = (page - 1) * limit;

      const query = { status: 1 };
      const [data, total] = await Promise.all([
        BacklinkModel.find(query)
          .skip(skip)
          .limit(limit)
          .sort({ createdAt: -1 }),
        BacklinkModel.countDocuments(query),
      ]);

      const pagination = {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      };

      return {
        success: true,
        pagination,
        data,
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  // ✅ Get backlink by ID
  async getBacklinkById(id) {
    try {
      const backlink = await BacklinkModel.findById(id);
      if (!backlink) {
        return {
          success: false,
          message: "Backlink not found!",
        };
      }
      return {
        success: true,
        data: backlink,
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  // ✅ Update backlink
  async updateBacklink(id, updateData) {
    try {
      const backlink = await BacklinkModel.findById(id);
      if (!backlink) {
        return {
          success: false,
          message: "Backlink not found!",
        };
      }
      backlink.name = updateData.name || backlink.name;
      backlink.url = updateData.url || backlink.url;
      backlink.status = updateData.status ?? backlink.status;
      const updated = await backlink.save();
      return {
        success: true,
        message: "Backlink updated successfully",
        data: updated,
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  // ✅ Delete backlink
  async deleteBacklink(id) {
    try {
      const backlink = await BacklinkModel.findById(id);
      if (!backlink) {
        return {
          success: false,
          message: "Backlink not found!",
        };
      }
      await BacklinkModel.deleteOne({ _id: id });
      return {
        success: true,
        message: "Backlink deleted successfully",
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
export default new BacklinkService();
