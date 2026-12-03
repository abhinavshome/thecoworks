import ContactModel from "../models/contact.model.js";
import cache from "../../../utils/cache.js";

class ContactService {
  clearPaginatedCache() {
    const keys = cache.keys();
    keys.forEach((key) => {
      if (key.startsWith("contact-page-")) {
        cache.del(key);
      }
    });
  }

  // ✅ Create and clear contact cache
  async createContact({ name, phone, type, company_name,team_size, email, description }) {
    try {
      const addcontact = new ContactModel({
        name,
        phone,
        type,
        company_name,
        team_size,
        email,
        description,
      });
      const savedContact = await addcontact.save();

      // 🔥 Invalidate paginated caches
      this.clearPaginatedCache();
      console.log(cache.keys());

      return {
        success: true,
        message: "Contact added successfully!",
        data: savedContact,
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  // ✅ Get paginated + search contact
  async getContact(page = 1, limit = 20, search = "") {
    try {
      const cacheKey = `contact-page-${page}-limit-${limit}-search-${search}`;
      const cachedData = cache.get(cacheKey);

      if (cachedData) {
        return {
          success: true,
          data: cachedData.data,
          pagination: cachedData.pagination,
          message: "Data from cache",
        };
      }
      const skip = (page - 1) * limit;
      // 👀 Search logic
      const query = {};
      if (search) {
        query.name = { $regex: search, $options: "i" }; // case-insensitive
      }
      const [data, total] = await Promise.all([
        ContactModel.find(query)
          .skip(skip)
          .limit(limit)
          .sort({ createdAt: -1 }),
        ContactModel.countDocuments(query),
      ]);

      const pagination = {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      };

      const result = {
        success: true,
        pagination,
        data,
      };

      cache.set(cacheKey, result);
      console.log(cache.keys());

      return result;
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  // ✅ Get category by ID with cache
  //   async getTagById(id) {
  //     try {
  //       const cacheKey = `tag-${id}`;
  //       const cachedTag = cache.get(cacheKey);

  //       if (cachedTag) {
  //         return {
  //           success: true,
  //           data: cachedTag,
  //           message: "Data from cache",
  //         };
  //       }

  //       const tag = await TagModel.findById(id);

  //       if (!tag) {
  //         return {
  //           success: false,
  //           message: "tag not found!",
  //         };
  //       }

  //       cache.set(cacheKey, tag);

  //       return {
  //         success: true,
  //         data: tag,
  //       };
  //     } catch (error) {
  //       return {
  //         success: false,
  //         message: "Something went wrong!",
  //         error: error.message,
  //       };
  //     }
  //   }

  // ✅ Update category, clear id cache and paginated cache
  //   async updateTag(id, updateData) {
  //     try {
  //       const tag = await TagModel.findOne({ _id: id });
  //       if (!tag) {
  //         return {
  //           success: false,
  //           message: "tag not found!",
  //         };
  //       }

  //       tag.tag_name =
  //         updateData.tag_name || tag.tag_name;
  //       tag.status = updateData.status || tag.status;

  //       const updated = await tag.save();

  //       // 🔥 Invalidate specific tag and paginated caches
  //       const cacheKey = `tag-${id}`;
  //       cache.del(cacheKey);
  //       this.clearPaginatedCache();
  //       console.log(cache.keys());

  //       return {
  //         success: true,
  //         message: "tag updated successfully",
  //         data: updated,
  //       };
  //     } catch (error) {
  //       return {
  //         success: false,
  //         message: "Something went wrong!",
  //         error: error.message,
  //       };
  //     }
  //   }

  // delete category

  //   async deleteTag(id) {
  //     try {
  //       const tag = await TagModel.findById(id);

  //       if (!tag) {
  //         return {
  //           success: false,
  //           message: "tag not found!",
  //         };
  //       }
  //       await TagModel.deleteOne({ _id: id }); // Correct way to delete
  //       // 🔥 Invalidate specific tag and paginated caches
  //       const cacheKey = `tag-${id}`;
  //       cache.del(cacheKey);
  //       this.clearPaginatedCache();
  //       console.log(cache.keys());

  //       return {
  //         success: true,
  //         message: "tag deleted successfully",
  //       };
  //     } catch (error) {
  //       return {
  //         success: false,
  //         message: "Something went wrong!",
  //         error: error.message,
  //       };
  //     }
  //   }


  async updateContactStatus(id) {
    try {
      const contact = await ContactModel.findById(id);
      if (!contact) {
        return {
          success: false,
          message: "Contact not found!",
        };
      }
  
      // Toggle status: if 1 then 0, if 0 then 1
      contact.status = contact.status === 1 ? 0 : 1;
      const updated = await contact.save();
  
      this.clearPaginatedCache();
      const cacheKey = `contact-${id}`;
      cache.del(cacheKey);
  
      return {
        success: true,
        message: "Contact status updated successfully",
        data: updated,
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }
  
}

export default new ContactService();
