import ApplicantModel from "../models/applicant.model.js";

class ApplicantService {
  async createApplicant({
    career_id,
    department_id,
    name,
    phone,
    email,
    resume,
  }) {
    try {
      const addApplicant = new ApplicantModel({
        career_id,
        department_id,
        name,
        phone,
        email,
        resume,
      });
      const savedApplicant = await addApplicant.save();

      return {
        success: true,
        message: "Applicants added successfully!",
        data: savedApplicant,
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  // ✅ Get paginated + search applicant
  async getApplicant(page = 1, limit = 20, search = "", department_id = null) {
    try {
      const skip = (page - 1) * limit;
      const query = {};

      if (search) {
        query.name = { $regex: search, $options: "i" };
      }

      if (department_id !== null) {
        query.department_id = Number(department_id); // ✅ cast to Number
      }

      const [data, total] = await Promise.all([
        ApplicantModel.find(query)
          .skip(skip)
          .limit(limit)
          .sort({ createdAt: -1 }),
        ApplicantModel.countDocuments(query),
      ]);

      return {
        success: true,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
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

  async updateApplicantStatus(id) {
    try {
      const applicant = await ApplicantModel.findById(id);
      if (!applicant) {
        return {
          success: false,
          message: "applicant not found!",
        };
      }

      // Toggle status: if 1 then 0, if 0 then 1
      applicant.status = applicant.status === 1 ? 0 : 1;
      const updated = await applicant.save();
      return {
        success: true,
        message: "Applicant status updated successfully",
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
}

export default new ApplicantService();
