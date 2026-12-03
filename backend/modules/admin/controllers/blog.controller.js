import BlogService from "../services/blog.service.js";

export const create = async (req, res) => {
  try {
    const response = await BlogService.createBlog(req.body, req.file);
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
  const search = req.query.search || '';

  const response = await BlogService.getBlog(page, limit, search);
  res.status(response.success ? 200 : 400).json(response);
};

export const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await BlogService.getBlogById(id);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

export const getBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const response = await BlogService.getBlogBySlug(slug);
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
    const response = await BlogService.updateBlog(id, req.body, req.file);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

export const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await BlogService.deleteBlog(id);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};
