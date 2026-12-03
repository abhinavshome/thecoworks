import landmarkService from "../services/landmark.service.js";

export const create = async (req, res) => {
  try {
    const response = await landmarkService.createLandmark(req.body);
    return res.status(response.success ? 201 : 400).json(response);
  } catch (error) {
    console.error("Error in landmark create:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

export const get = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const search = req.query.search || "";


  const response = await landmarkService.getlandmark(page, limit,search);
  res.status(response.success ? 200 : 400).json(response);
};

// export const getById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const response = await backlinkService.getBacklinkById(id);
//     res.status(response.success ? 200 : 404).json(response);
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: error.message,
//     });
//   }
// };