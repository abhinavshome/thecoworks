import applicantService from '../services/applicant.service.js';
import { uploadToCloudinary } from '../../../utils/cloudinaryUpload.js';

export const create = async (req, res) => {
  try {
    const {
      career_id,
      department_id,
      name,
      phone,
      email,
    } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Resume file is required' });
    }

    const result = await uploadToCloudinary(
      req.file.buffer,
      'resumes',
      name.replace(/\s/g, '_'),
      req.file.mimetype // ✅ pass mimetype here
    );
        const resume = result.secure_url;

    const response = await applicantService.createApplicant({
      career_id,
      department_id,
      name,
      phone,
      email,
      resume,
    });

    res.status(response.success ? 201 : 400).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

export const get = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const search = req.query.search || "";
  const department_id = req.query.department_id || null;

  const response = await applicantService.getApplicant(page, limit, search, department_id);
  res.status(response.success ? 200 : 400).json(response);
};


// export const deleteTag = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const response = await tagService.deleteTag(id);
//     res.status(response.success ? 200 : 404).json(response);
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: error.message,
//     });
//   }
// };
export const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await applicantService.updateApplicantStatus(id);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};