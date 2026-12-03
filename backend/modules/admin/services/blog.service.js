import BlogModel from '../models/blog.model.js';
import cache from '../../../utils/cache.js';
import cloudinary from '../../../utils/cloudinary.js';
import { Readable } from 'stream';

class BlogService {
  clearPaginatedCache() {
    const keys = cache.keys();
    keys.forEach((key) => {
      if (key.startsWith('blogs-page-')) {
        cache.del(key);
      }
    });
  }

  async streamUpload(fileBuffer, folder) {
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder },
        (error, result) => {
          if (error) return reject(error);
          resolve(result.secure_url);
        }
      );
      Readable.from(fileBuffer).pipe(stream);
    });
  }

  async createBlog(data, file) {
    try {
      const {
        title,
        short_description,
        description,
        schedule,
        readTime,
        meta_title,
        meta_keywords,
        meta_description,
      } = data;

      const slug = title
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');

      let imageUrl = '';
      if (file) {
        imageUrl = await this.streamUpload(file.buffer, 'rahane-estates/blogs');
      }

      const newBlog = new BlogModel({
        title,
        slug,
        image: imageUrl,
        short_description,
        description,
        schedule,
        readTime,
        meta_title,
        meta_keywords,
        meta_description,
      });

      const savedBlog = await newBlog.save();
      this.clearPaginatedCache();

      return {
        success: true,
        message: 'Blog added successfully!',
        data: savedBlog,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Something went wrong!',
        error: error.message,
      };
    }
  }

  async getBlog(page = 1, limit = 10, search = '') {
    try {
      const cacheKey = `blogs-page-${page}-limit-${limit}-search-${search}`;
      const cachedData = cache.get(cacheKey);

      if (cachedData) {
        return {
          success: true,
          data: cachedData.data,
          pagination: cachedData.pagination,
          message: 'Data from cache',
        };
      }

      const skip = (page - 1) * limit;
      const query = { status: 1 };

      if (search) {
        query.title = { $regex: search, $options: 'i' };
      }

      const [data, total] = await Promise.all([
        BlogModel.find(query).skip(skip).limit(limit).sort({ createdAt: -1 }),
        BlogModel.countDocuments(query),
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

      return result;
    } catch (error) {
      return {
        success: false,
        message: 'Something went wrong!',
        error: error.message,
      };
    }
  }

  async getBlogById(id) {
    try {
      const cacheKey = `blogs-${id}`;
      const cachedBlog = cache.get(cacheKey);

      if (cachedBlog) {
        return {
          success: true,
          data: cachedBlog,
          message: 'Data from cache',
        };
      }

      const blog = await BlogModel.findById(id);

      if (!blog) {
        return {
          success: false,
          message: 'Blog not found!',
        };
      }

      cache.set(cacheKey, blog);

      return {
        success: true,
        data: blog,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Something went wrong!',
        error: error.message,
      };
    }
  }

  // get by slug

  async getBlogBySlug(slug) {
    try {
      const blog = await BlogModel.findOne({ slug });
      if (!blog) {
        return { success: false, message: "Blog not found" };
      }
      return { success: true, data: blog };
    } catch (error) {
      return {
        success: false,
        message: "Error fetching blog",
        error: error.message,
      };
    }
  }

  async updateBlog(id, updateData, file) {
    try {
      const blog = await BlogModel.findById(id);
      if (!blog) {
        return {
          success: false,
          message: 'Blog not found!',
        };
      }

      if (updateData.title) {
        blog.slug = updateData.title
          .toLowerCase()
          .trim()
          .replace(/[^\w\s-]/g, '')
          .replace(/[\s_-]+/g, '-')
          .replace(/^-+|-+$/g, '');
        blog.title = updateData.title;
      }

      if (file) {
        const imageUrl = await this.streamUpload(file.buffer, 'rahane-estates/blogs');
        blog.image = imageUrl;
      }

      blog.short_description = updateData.short_description || blog.short_description;
      blog.description = updateData.description || blog.description;
      blog.schedule = updateData.schedule || blog.schedule;
      blog.readTime = updateData.readTime || blog.readTime;

      blog.meta_title = updateData.meta_title || blog.meta_title;
      blog.meta_keywords = Array.isArray(updateData.meta_keywords)
        ? updateData.meta_keywords
        : blog.meta_keywords;
      blog.meta_description = updateData.meta_description || blog.meta_description;
      blog.status = updateData.status || blog.status;

      const updatedBlog = await blog.save();
      cache.del(`blogs-${id}`);
      this.clearPaginatedCache();

      return {
        success: true,
        message: 'Blog updated successfully',
        data: updatedBlog,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Something went wrong!',
        error: error.message,
      };
    }
  }
  async deleteBlog(id) {
    try {
      const blog = await BlogModel.findById(id);

      if (!blog) {
        return {
          success: false,
          message: 'Blog not found!',
        };
      }

      await BlogModel.deleteOne({ _id: id });

      const cacheKey = `blogs-${id}`;
      cache.del(cacheKey);
      this.clearPaginatedCache();

      return {
        success: true,
        message: 'Blog deleted successfully',
      };
    } catch (error) {
      return {
        success: false,
        message: 'Something went wrong!',
        error: error.message,
      };
    }
  }
}

export default new BlogService();
