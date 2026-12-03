import categoryService from "../services/category.service.js";

export const create = async (req, res) => {
  try {
    const response = await categoryService.createCategory(req.body);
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

  const response = await categoryService.getCategory(page, limit, search);
  res.status(response.success ? 200 : 400).json(response);
};

export const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await categoryService.getCategoryById(id);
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
    const response = await categoryService.updateCategory(id, updateData);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await categoryService.deleteCategory(id);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};
