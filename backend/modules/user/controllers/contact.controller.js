import contactService from "../services/contact.service.js";

export const create = async (req, res) => {
  try {
    const response = await contactService.createContact(req.body);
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

  const response = await contactService.getContact(page, limit, search);
  res.status(response.success ? 200 : 400).json(response);
};

// export const getById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const response = await tagService.getTagById(id);
//     res.status(response.success ? 200 : 404).json(response);
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: error.message,
//     });
//   }
// };

// export const update = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updateData = req.body;
//     const response = await tagService.updateTag(id, updateData);
//     res.status(response.success ? 200 : 404).json(response);
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: error.message,
//     });
//   }
// };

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
    const response = await contactService.updateContactStatus(id);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};