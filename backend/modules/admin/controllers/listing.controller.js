import listingService from "../services/listing.service.js";

export const create = async (req, res) => {
  try {
    // 🛠 Pass both req.body and req.files to the service
    const response = await listingService.createListing(req.body, req.files);

    return res.status(response.success ? 201 : 400).json(response);
  } catch (error) {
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

  const response = await listingService.getAllListings({ page, limit, search });
  res.status(response.success ? 200 : 400).json(response);
};

// get listing user wise

export const getAllListingsUser = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;
    const userId = req.user?.id;

    const result = await listingService.getAllUserData({
      page: parseInt(page),
      limit: parseInt(limit),
      search,
      userId,
    });

    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await listingService.getListingById(id);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};
export const getBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const response = await listingService.getListingBySlug(slug);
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
    console.log("BODY:", req.body);
    console.log("FILES:", req.files);

    const result = await listingService.updateListing(
      req.params.id,
      req.body,
      req.files,
    );

    res.status(result.success ? 200 : 404).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteListing = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await listingService.deleteListing(id);
    res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

// filter
export const filterListings = async (req, res) => {
  try {
    const filters = req.query;
    const response = await listingService.filterListings(filters);
    res.status(response.success ? 200 : 400).json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};
