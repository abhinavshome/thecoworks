import adminService from "../services/admin.service.js";

export const register = async (req, res) => {
  try {
    const response = await adminService.createAdmin(req.body);
    res.status(response.success ? 201 : 400).json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const response = await adminService.loginAdmin(req.body);
    res.status(response.success ? 200 : 400).json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

export const get = async (req, res) => {
  try {
    const response = await adminService.getAdmin();
    res.status(response.success ? 200 : 400).json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

export const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await adminService.getAdminById(id);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

export const updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await adminService.updateAdmin(id, req.body);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

export const deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await adminService.deleteAdmin(id);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// Called by the frontend on every page load to verify token + suspension status
export const me = async (req, res) => {
  try {
    const response = await adminService.verifyAdminStatus(req.admin.id);
    if (!response.success) {
      return res.status(response.code === "SUSPENDED" ? 403 : 401).json(response);
    }
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};
