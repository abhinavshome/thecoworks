import express from "express";
import {
  create,
  get,
  getAllListingsUser,
  getById,
  getBySlug,
  update,
  deleteListing,
  filterListings,
} from "../controllers/listing.controller.js";

import upload from "../../../utils/multer.js";
import { verifyToken } from "../../../middleware/authMiddlewareFrontend.js";

const router = express.Router();

// Create listing (POST)
router.post("/listing-create", upload.array("images", 10), create);

// Get all listings (GET)
router.get("/listing-get", get);
router.get("/listing-get-userwise", verifyToken, getAllListingsUser);

// Get listing by ID (GET)
router.get("/listing/:id", getById);

// Get listing by slug (GET)
router.get("/listingslug/:slug", getBySlug);

// Update listing (PUT)
router.put("/listing-update/:id", upload.array("images", 10), update);

// Delete listing (DELETE)
router.delete("/listing-delete/:id", deleteListing);
router.get("/filter-listings/filter", filterListings);

export default router;
