import CareerModel from "../models/career.model.js";
import cache from "../../../utils/cache.js";

class CareerService {
  clearPaginatedCache() {
    const keys = cache.keys();
    keys.forEach((key) => {
      if (key.startsWith("careers-page-")) {
        cache.del(key);
      }
    });
  }

  // ✅ Create and clear carrer cache
  async createCareer({
    title,
    location,
    type,
    salary,
    jd,
    requirement,
    responsibility,
    department,
  }) {
    try {
      // const existingCategory = await CategoryModel.findOne({ category_name });
      // if (existingCategory) {
      //   return {
      //     success: false,
      //     message: "Category already exists!",
      //   };
      // }

      const slug = title
        .toString()
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_-]+/g, "-")
        .replace(/^-+|-+$/g, "");

      const addcareer = new CareerModel({
        title,
        slug,
        location,
        type,
        salary,
        jd,
        requirement,
        responsibility,
        department,
      });
      const savedCareer = await addcareer.save();

      // 🔥 Invalidate paginated caches
      this.clearPaginatedCache();
      console.log(cache.keys());

      return {
        success: true,
        message: "Career added successfully!",
        data: savedCareer,
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  // ✅ Get paginated + search career
  async getCareer(page = 1, limit = 20, search = "", department = null) {
    try {
      const cacheKey = `careers-page-${page}-limit-${limit}-search-${search}-department-${department}`;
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

      // Build query with optional department filter
      const query = { status: 1 };
      if (search) {
        query.title = { $regex: search, $options: "i" }; // Case-insensitive search
      }
      if (department) {
        query.department = department; // Filter by department if provided
      }

      const [data, total] = await Promise.all([
        CareerModel.find(query).skip(skip).limit(limit).sort({ createdAt: -1 }),
        CareerModel.countDocuments(query),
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

  // ✅ Get carrer by ID with cache
  async getCareerById(id) {
    try {
      const cacheKey = `careers-${id}`;
      const cachedCareer = cache.get(cacheKey);

      if (cachedCareer) {
        return {
          success: true,
          data: cachedCareer,
          message: "Data from cache",
        };
      }

      const career = await CareerModel.findById(id);

      if (!career) {
        return {
          success: false,
          message: "Career not found!",
        };
      }

      cache.set(cacheKey, career);

      return {
        success: true,
        data: career,
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  // ✅ Update career, clear id cache and paginated cache
  async updateCareer(id, updateData) {
    try {
      const career = await CareerModel.findOne({ _id: id });
      if (!career) {
        return {
          success: false,
          message: "Career not found!",
        };
      }

      // Update all fields
      if (updateData.title) {
        career.slug = updateData.title
          .toString()
          .toLowerCase()
          .trim()
          .replace(/[^\w\s-]/g, "")
          .replace(/[\s_-]+/g, "-")
          .replace(/^-+|-+$/g, "");
      }
      career.title = updateData.title || career.title;
      career.location = updateData.location || career.location;
      career.type = updateData.type || career.type;
      career.salary = updateData.salary || career.salary;
      career.jd = updateData.jd || career.jd;
      career.requirement = Array.isArray(updateData.requirement)
        ? updateData.requirement
        : career.requirement;
      career.responsibility = Array.isArray(updateData.responsibility)
        ? updateData.responsibility
        : career.responsibility;
      career.department = updateData.department || career.department;
      career.status = updateData.status || career.status; // if you have status

      const updated = await career.save();

      // 🔥 Invalidate specific career and paginated caches
      const cacheKey = `careers-${id}`;
      cache.del(cacheKey);
      this.clearPaginatedCache();
      console.log(cache.keys());

      return {
        success: true,
        message: "Career updated successfully",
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

  // delete career

  async deleteCareer(id) {
    try {
      const career = await CareerModel.findById(id);

      if (!career) {
        return {
          success: false,
          message: "Career not found!",
        };
      }
      await CareerModel.deleteOne({ _id: id }); // Correct way to delete
      // 🔥 Invalidate specific carrer and paginated caches
      const cacheKey = `careers-${id}`;
      cache.del(cacheKey);
      this.clearPaginatedCache();
      console.log(cache.keys());

      return {
        success: true,
        message: "Career deleted successfully",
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

export default new CareerService();
