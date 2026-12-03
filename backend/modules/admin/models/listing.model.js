import mongoose, { Schema } from "mongoose";
import { type } from "os";

const ListingSchema = new Schema(
  {
    user_id: {
      type: String, // <-- ObjectId type
    },
    title: {
      type: String,
      // required: true,
    },
    slug: {
      type: String,
      // required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    city: {
      type: String,
      // required: true,
    },
    landmark: {
      type: String,
    },
    full_address: {
      type: String,
    },
    category_name: {
      type: [String],
    },
    tag_name: {
      type: String,
    },

    listing_type: {
      type: String,
      // required: true,
    },
    space_type: {
      type: String,
      // required: true,
    },

    building_name: {
      type: String,
    },

    super_area: {
      type: String, // in sq. ft.
    },
    carpet_area: {
      type: String, // in sq. ft.
    },
    total_floors: {
      type: String,
    },
    floor_no: {
      type: String,
    },
    units_on_floor: {
      type: String,
    },
    washroom: {
      type: String,
    },
    facing: {
      type: String,
    },
    no_of_lifts: {
      type: String,
    },
    rent: {
      type: String,
    },

    // Coworking
    desk_type: {
      type: String,
    },
    seats_available: {
      type: String,
    },
    meeting_room_access: {
      type: String,
    },
    pantry_access: {
      type: String,
    },
    pricing_per_seat: {
      type: String,
    },
    minimum_booking_duration: {
      type: String, // e.g., "1 month", "6 months"
    },
    shared_or_private: {
      type: String,
    },

    //Managed Office Specific
    fully_furnished: {
      type: String,
    },
    it_support_available: {
      type: String,
    },
    manager_services_included: {
      type: String,
    },
    custom_branding_allowed: {
      type: String,
    },

    lease_duration_flexibility: {
      type: String, // e.g., "Flexible", "Fixed"
    },
    on_site_admin_staff: {
      type: String,
    },
    it_infrastructure_included: {
      type: String,
    },

    // common
    amenities: [
      {
        type: [String],
      },
    ],
    description: {
      type: String,
    },
    images: [
      {
        type: [String], // URL or path
      },
    ],
    status: {
      type: String,
      enum: [0, 1, 2],
      default: 1,
    },
    meta_title: {
      type: String,
      trim: true,
    },
    meta_keywords: {
      type: [String],
      trim: true,
    },
    meta_description: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

const Listing = mongoose.model("Listing", ListingSchema);
export default Listing;
