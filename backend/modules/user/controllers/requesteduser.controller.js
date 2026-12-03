import userService from "../services/requesteduser.service.js";
export const register = async (req, res) => {
  try {
    const response = await userService.createRequestedUser(req.body);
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
  try {
    const response = await userService.getUser();
    res.status(response.success ? 201 : 400).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "server error",
      error: error.message,
    });
  }
};
export const deleteuser = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await userService.deleteUser(id);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};
