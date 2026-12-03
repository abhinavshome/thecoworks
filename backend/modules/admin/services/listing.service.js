import ListingModel from "../models/listing.model.js";
import { uploadToCloudinary } from "../../../utils/cloudinaryUpload.js";

class ListingService {
  // Create a new listing
  async createListing(data, files) {
    try {
      if (data.title) {
        data.slug = data.title
          .toLowerCase()
          .trim()
          .replace(/[^\w\s-]/g, "")
          .replace(/[\s_-]+/g, "-")
          .replace(/^-+|-+$/g, "");
      }

      const imageUrls = [];

      if (files && files.length > 0) {
        for (const file of files) {
          const result = await uploadToCloudinary(
            file.buffer,
            "skyez/listings",
            undefined,
            file.mimetype,
          );
          imageUrls.push(result.secure_url);
        }
      }

      data.images = imageUrls;

      const listing = new ListingModel(data);
      const savedData = await listing.save();

      return {
        success: true,
        message: "Listing Added Successfully!",
        data: savedData,
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  // Get all listings
  async getAllListings({ page, limit, search = "" }) {
    try {
      const skip = (page - 1) * limit;
      const query = {};
      if (search) {
        query.city = { $regex: search, $options: "i" }; // case-insensitive
      }
      const [data, total] = await Promise.all([
        ListingModel.find(query)
          .skip(skip)
          .limit(limit)
          .sort({ createdAt: -1 }),
        ListingModel.countDocuments(query),
      ]);

      const pagination = {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      };

      return {
        success: true,
        pagination,
        data,
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  // get all user listing

  async getAllUserData({ page = 1, limit = 10, search = "", userId }) {
    const query = {
      title: { $regex: search, $options: "i" },
    };

    if (userId) {
      query.user_id = userId;
    }

    const skip = (page - 1) * limit;

    const [data, totalItems] = await Promise.all([
      ListingModel.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("user_id", "name email"), // ✅ populate user with name and email only
      ListingModel.countDocuments(query),
    ]);

    return {
      pagination: {
        totalItems,
        currentPage: page,
        totalPages: Math.ceil(totalItems / limit),
        limit,
      },
      data,
    };
  }

  async filterListings(filters) {
    try {
      const query = {};

      // General keyword search (e.g., ?search=delhi)
      if (filters.search) {
        const searchRegex = { $regex: filters.search, $options: "i" };
        query.$or = [
          { city: searchRegex },
          { category_name: searchRegex },
          { landmark: searchRegex },
          { full_address: searchRegex },
          { tag_name: searchRegex },
          { listing_type: searchRegex },
        ];
      }

      // Optional: still allow specific filters too
      if (filters.city) {
        query.city = { $regex: filters.city, $options: "i" };
      }
      if (filters.listing_type) {
        query.listing_type = { $regex: filters.listing_type, $options: "i" };
      }

      if (filters.category_name) {
        query.category_name = { $regex: filters.category_name, $options: "i" };
      }
      if (filters.tag_name) {
        query.tag_name = { $regex: filters.tag_name, $options: "i" };
      }

      if (filters.landmark) {
        query.landmark = { $regex: filters.landmark, $options: "i" };
      }

      const data = await ListingModel.find(query);

      return {
        success: true,
        count: data.length,
        data,
      };
    } catch (error) {
      console.error("Filter error:", error);
      return {
        success: false,
        message: "Failed to fetch filtered media listings",
        error: error.message,
      };
    }
  }

  // Get listing by ID
  async getListingById(id) {
    try {
      const listing = await ListingModel.findById(id);
      if (!listing) {
        return { success: false, message: "Listing not found" };
      }
      return { success: true, data: listing };
    } catch (error) {
      return {
        success: false,
        message: "Error fetching listing",
        error: error.message,
      };
    }
  }

  // Get listing by Slug
  async getListingBySlug(slug) {
    try {
      const listing = await ListingModel.findOne({ slug });
      if (!listing) {
        return { success: false, message: "Listing not found" };
      }
      return { success: true, data: listing };
    } catch (error) {
      return {
        success: false,
        message: "Error fetching listing",
        error: error.message,
      };
    }
  }

  // Update listing
  async updateListing(id, data, files) {
    try {
      /* ---------------- SLUG GENERATION ---------------- */
      if (data.title) {
        data.slug = data.title
          .toLowerCase()
          .trim()
          .replace(/[^\w\s-]/g, "")
          .replace(/[\s_-]+/g, "-")
          .replace(/^-+|-+$/g, "");
      }

      let imageUrls = [];

      /* ---------------- HANDLE EXISTING IMAGES ---------------- */
      if (data.existing_images) {
        if (Array.isArray(data.existing_images)) {
          imageUrls = data.existing_images;
        } else {
          imageUrls = [data.existing_images];
        }
      }

      /* ---------------- HANDLE NEW FILE UPLOAD ---------------- */
      if (files && files.length > 0) {
        for (const file of files) {
          if (!file || !file.buffer) continue;

          const result = await uploadToCloudinary(
            file.buffer,
            "skyez/listings",
            undefined,
            file.mimetype,
          );

          if (result?.secure_url) {
            imageUrls.push(result.secure_url);
          }
        }
      }

      /* ---------------- SET IMAGES ONLY IF EXISTS ---------------- */
      if (imageUrls.length > 0) {
        data.images = imageUrls;
      }

      /* ---------------- UPDATE LISTING ---------------- */
      const updatedListing = await ListingModel.findByIdAndUpdate(
        id,
        { $set: data },
        {
          new: true,
          runValidators: true,
        },
      );

      if (!updatedListing) {
        return {
          success: false,
          message: "Listing not found",
        };
      }

      return {
        success: true,
        message: "Listing updated successfully!",
        data: updatedListing,
      };
    } catch (error) {
      console.error("Update error:", error);

      return {
        success: false,
        message: "Update failed",
        error: error.message,
      };
    }
  }

  // Delete listing
  async deleteListing(id) {
    try {
      const deleted = await ListingModel.findByIdAndDelete(id);
      if (!deleted) {
        return { success: false, message: "Listing not found" };
      }

      return { success: true, message: "Listing deleted successfully!" };
    } catch (error) {
      return { success: false, message: "Delete failed", error: error.message };
    }
  }
}

export default new ListingService();
