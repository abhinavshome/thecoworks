"use client";

import React, { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import dynamic from "next/dynamic";

const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

const url = process.env.NEXT_PUBLIC_BASE_URL;

type BlogForm = {
  title: string;
  image: File | null;
  existingImage: string;
  short_description: string;
  description: string;
  schedule: string;
  readTime: string;
  meta_title: string;
  meta_keywords: string[];
  meta_description: string;
  status: string;
};

type ErrorType = Partial<Record<keyof BlogForm, string>>;

const UpdateBlog = () => {
  const editor = useRef(null);
  const router = useRouter();
  const { id } = useParams();

  const [form, setForm] = useState<BlogForm>({
    title: "",
    image: null,
    existingImage: "",
    short_description: "",
    description: "",
    schedule: "",
    readTime: "",

    meta_title: "",
    meta_keywords: [""],
    meta_description: "",
    status: "1",
  });

  const [errors, setErrors] = useState<ErrorType>({});
  const [loading, setLoading] = useState(false);

  const validateField = (name: keyof BlogForm, value: any) => {
    let error = "";
    if (!value || (Array.isArray(value) && value.some((v) => !v.trim()))) {
      error = `${name.replace(/_/g, " ")} is required`;
    }
    setErrors((prev: ErrorType) => ({ ...prev, [name]: error }));
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${url}/blog-get/${id}`);
        if (res.data.success) {
          const blog = res.data.data;
          setForm({
            title: blog.title,
            image: null,
            existingImage: blog.image || "",
            short_description: blog.short_description,
            description: blog.description,
            schedule: blog.schedule?.slice(0, 16),
            readTime: blog.readTime,

            meta_title: blog.meta_title,
            meta_keywords: blog.meta_keywords || [""],
            meta_description: blog.meta_description,
            status: blog.status?.toString() || "1",
          });
        }
      } catch (err) {
        alert("Failed to load blog data.");
        router.push("/manage-blogs");
      }
    };

    fetchData();
  }, [id, router]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    index?: number
  ) => {
    const { name, value, files } = e.target as HTMLInputElement;

    if (name === "image") {
      setForm((prev) => {
        validateField("image", files?.[0]);
        return { ...prev, image: files?.[0] || null };
      });
    } else if (name === "meta_keywords" && typeof index === "number") {
      const updated = [...form.meta_keywords];
      updated[index] = value;
      setForm((prev) => ({ ...prev, meta_keywords: updated }));
      validateField("meta_keywords", updated);
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
      validateField(name as keyof BlogForm, value);
    }
  };

  const handleJoditChange = (name: keyof BlogForm, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleAdd = () => {
    const updated = [...form.meta_keywords, ""];
    setForm((prev) => ({ ...prev, meta_keywords: updated }));
    validateField("meta_keywords", updated);
  };

  const handleRemove = (index: number) => {
    const updated = [...form.meta_keywords];
    updated.splice(index, 1);
    setForm((prev) => ({ ...prev, meta_keywords: updated }));
    validateField("meta_keywords", updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    let hasError = false;
    const newErrors: ErrorType = {};

    Object.entries(form).forEach(([key, value]) => {
      if (!value || (Array.isArray(value) && value.some((v) => !v.trim()))) {
        newErrors[key as keyof BlogForm] = `${key.replace(/_/g, " ")} is required`;
        hasError = true;
      }
    });

    setErrors(newErrors);
    if (hasError) return;

    const formData = new FormData();
    formData.append("title", form.title);
    if (form.image) formData.append("image", form.image);
    formData.append("short_description", form.short_description);
    formData.append("description", form.description);
    formData.append("schedule", form.schedule);
    formData.append("readTime", form.readTime);

    formData.append("meta_title", form.meta_title);
    form.meta_keywords.forEach((kw) => formData.append("meta_keywords", kw));
    formData.append("meta_description", form.meta_description);
    formData.append("status", form.status);

    try {
      setLoading(true);
      const response = await axios.put(`${url}/blog-update/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.data.success) {
        alert("Blog updated successfully!");
        router.push("/manage-blogs");
      }
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update blog");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4 p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-2xl font-semibold mb-6">Update Blog</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          />
          {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
        </div>

        <div>
          <label className="block mb-1 font-medium">Schedule</label>
          <input
            type="datetime-local"
            name="schedule"
            value={form.schedule}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          />
          {errors.schedule && <p className="text-red-500 text-sm">{errors.schedule}</p>}
        </div>
        
        <div>
          <label className="block mb-1 font-medium">ReadTime</label>
          <input
            type="text"
            name="readTime"
            value={form.readTime}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          />
          {errors.readTime && <p className="text-red-500 text-sm">{errors.readTime}</p>}
        </div>

        <div>
          <label className="block mb-1 font-medium">Image</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          />
          {form.existingImage && !form.image && (
            <img
              src={form.existingImage}
              alt="existing"
              className="w-16 h-12 rounded-md object-cover mt-2"
            />
          )}
          {errors.image && <p className="text-red-500 text-sm">{errors.image}</p>}
        </div>

        <div>
          <label className="block mb-1 font-medium">Meta Title</label>
          <input
            type="text"
            name="meta_title"
            value={form.meta_title}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          />
          {errors.meta_title && <p className="text-red-500 text-sm">{errors.meta_title}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block mb-1 font-medium">Meta Keywords</label>
          {form.meta_keywords.map((kw, index) => (
            <div key={index} className="flex items-center gap-3 mb-2">
              <input
                type="text"
                name="meta_keywords"
                value={kw}
                onChange={(e) => handleChange(e, index)}
                className="w-full border px-3 py-2 rounded-md"
              />
              {form.meta_keywords.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemove(index)}
                  className="text-red-500 text-sm"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={handleAdd}
            className="mt-1 text-white bg-blue-600 px-3 py-1 rounded"
          >
            Add Keyword
          </button>
          {errors.meta_keywords && (
            <p className="text-red-500 text-sm">{errors.meta_keywords}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block mb-1 font-medium">Meta Description</label>
          <textarea
            name="meta_description"
            value={form.meta_description}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          />
          {errors.meta_description && (
            <p className="text-red-500 text-sm">{errors.meta_description}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block mb-1 font-medium">Short Description</label>
          <textarea
            name="short_description"
            value={form.short_description}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          />
          {errors.short_description && (
            <p className="text-red-500 text-sm">{errors.short_description}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block mb-1 font-medium">Description</label>
          <JoditEditor
            ref={editor}
            value={form.description}
            onBlur={(newContent) => handleJoditChange("description", newContent)}
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description}</p>
          )}
        </div>

        <div className="md:col-span-2 flex items-center gap-4 mt-4">
          <label className="block font-medium">Status:</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="border px-3 py-2 rounded-md"
          >
            <option value="1">Active</option>
            <option value="0">Inactive</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md mt-4"
          >
            {loading ? "Updating..." : "Update Blog"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateBlog;
