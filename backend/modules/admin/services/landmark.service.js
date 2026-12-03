import LandmarkModel from "../models/landmark.model.js";

class LandmarkService {
  async createLandmark({ city, landmark }) {
    try {
      const newLandmark = new LandmarkModel({ city, landmark });
      const adddata = newLandmark.save();
      return {
        success: true,
        message: "Landmark added Successfully!",
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  async getlandmark({ page, limit,search = "" }) {
    try {
      const skip = (page - 1) * limit;
      const query = {};
      if (search) {
        query.landmark = { $regex: search, $options: "i" }; // case-insensitive
      }
      const [data, total] = await Promise.all([
        LandmarkModel.find(query)
          .skip(skip)
          .limit(limit)
          .sort({ createdAt: -1 }),
        LandmarkModel.countDocuments(query),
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
}
export default new LandmarkService();
