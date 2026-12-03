import CareerService from "../services/career.service.js";

export const create = async (req, res) => {
  try {
    const response = await CareerService.createCareer(req.body);
    res.status(response.success ? 201 : 400).json(response);
  } catch (error) {
    res.status(500).json({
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
  const department = req.query.department || null; // Get the department filter from query params

  const response = await CareerService.getCareer(page, limit, search, department);
  res.status(response.success ? 200 : 400).json(response);
};

export const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await CareerService.getCareerById(id);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

export const update = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const response = await CareerService.updateCareer(id, updateData);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

export const deleteCareer = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await CareerService.deleteCareer(id);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};