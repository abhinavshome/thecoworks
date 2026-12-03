import CategoryModel from "../models/category.model.js";
import cache from "../../../utils/cache.js";

class CategoryService {
  clearPaginatedCache() {
    const keys = cache.keys();
    keys.forEach((key) => {
      if (key.startsWith("categories-page-")) {
        cache.del(key);
      }
    });
  }

  // ✅ Create and clear category cache
  async createCategory({ category_name }) {
    try {
      // const existingCategory = await CategoryModel.findOne({ category_name });
      // if (existingCategory) {
      //   return {
      //     success: false,
      //     message: "Category already exists!",
      //   };
      // }

      const addcategory = new CategoryModel({ category_name });
      const savedCategory = await addcategory.save();

      // 🔥 Invalidate paginated caches
      this.clearPaginatedCache();
      console.log(cache.keys());

      return {
        success: true,
        message: "Category added successfully!",
        data: savedCategory,
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  // ✅ Get paginated + search category
  async getCategory(page = 1, limit = 20, search = "") {
    try {
      const cacheKey = `categories-page-${page}-limit-${limit}-search-${search}`;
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
      const query = { status: 1 };
      if (search) {
        query.category_name = { $regex: search, $options: "i" }; // case-insensitive
      }
      const [data, total] = await Promise.all([
        CategoryModel.find(query).skip(skip).limit(limit).sort({createdAt: -1}) ,
        CategoryModel.countDocuments(query),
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
  async getCategoryById(id) {
    try {
      const cacheKey = `category-${id}`;
      const cachedCategory = cache.get(cacheKey);

      if (cachedCategory) {
        return {
          success: true,
          data: cachedCategory,
          message: "Data from cache",
        };
      }

      const category = await CategoryModel.findById(id);

      if (!category) {
        return {
          success: false,
          message: "Category not found!",
        };
      }

      cache.set(cacheKey, category);

      return {
        success: true,
        data: category,
      };
    } catch (error) {
      return {
        success: false,
        message: "Something went wrong!",
        error: error.message,
      };
    }
  }

  // ✅ Update category, clear id cache and paginated cache
  async updateCategory(id, updateData) {
    try {
      const category = await CategoryModel.findOne({ _id: id });
      if (!category) {
        return {
          success: false,
          message: "Category not found!",
        };
      }

      category.category_name =
        updateData.category_name || category.category_name;
      category.status = updateData.status || category.status;

      const updated = await category.save();

      // 🔥 Invalidate specific category and paginated caches
      const cacheKey = `category-${id}`;
      cache.del(cacheKey);
      this.clearPaginatedCache();
      console.log(cache.keys());

      return {
        success: true,
        message: "Category updated successfully",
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

  // delete category

  async deleteCategory(id) {
    try {
      const category = await CategoryModel.findById(id);

      if (!category) {
        return {
          success: false,
          message: "Category not found!",
        };
      }
      await CategoryModel.deleteOne({ _id: id }); // Correct way to delete
      // 🔥 Invalidate specific category and paginated caches
      const cacheKey = `category-${id}`;
      cache.del(cacheKey);
      this.clearPaginatedCache();
      console.log(cache.keys());

      return {
        success: true,
        message: "Category deleted successfully",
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

export default new CategoryService();
