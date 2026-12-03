import leadService from "../services/lead.service.js";

export const create = async (req, res) => {
  try {
    const response = await leadService.createLead(req.body);
    res.status(response.success ? 201 : 400).json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

export const get = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || "";
    const response = await leadService.getLeads(page, limit, search);
    res.status(response.success ? 200 : 400).json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await leadService.updateLeadStatus(id);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};
