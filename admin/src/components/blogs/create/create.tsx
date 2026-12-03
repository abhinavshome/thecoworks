"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import dynamic from "next/dynamic";

// Dynamically import JoditEditor (for SSR compatibility)
const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

const url = process.env.NEXT_PUBLIC_BASE_URL;

// Define form shape
type BlogForm = {
  title: string;
  image: File | null;
  short_description: string;
  description: string;
  schedule: string;
  readTime: string;

  meta_title: string;
  meta_keywords: string[];
  meta_description: string;
};

// Define errors type
type ErrorState = Partial<Record<keyof BlogForm, string>>;

const CreateBlog = () => {
  const editor = useRef(null);
  const router = useRouter();

  const [form, setForm] = useState<BlogForm>({
    title: "",
    image: null,
    short_description: "",
    description: "",
    schedule: "",
    readTime: "",

    meta_title: "",
    meta_keywords: [""],
    meta_description: "",
  });

  const [errors, setErrors] = useState<ErrorState>({});
  const [loading, setLoading] = useState(false);

  const validateField = (name: keyof BlogForm, value: any) => {
    let error = "";
    if (!value || (Array.isArray(value) && value.some((kw) => !kw.trim()))) {
      error = `${name.replace(/_/g, " ")} is required`;
    }
    setErrors((prev: ErrorState) => ({ ...prev, [name]: error }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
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

  const handleDescriptionChange = (newContent: string) => {
    setForm((prev) => ({ ...prev, description: newContent }));
    validateField("description", newContent);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    let hasError = false;
    const newErrors: ErrorState = {};

    Object.entries(form).forEach(([key, value]) => {
      if (
        !value ||
        (Array.isArray(value) && value.some((kw) => !kw.trim()))
      ) {
        newErrors[key as keyof BlogForm] = `${key.replace(/_/g, " ")} is required`;
        hasError = true;
      }
    });

    setErrors(newErrors);
    if (hasError) return;

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("image", form.image as Blob);
    formData.append("short_description", form.short_description);
    formData.append("description", form.description);
    formData.append("schedule", form.schedule);
    formData.append("readTime", form.readTime);

    formData.append("meta_title", form.meta_title);
    form.meta_keywords.forEach((kw) => formData.append("meta_keywords", kw));
    formData.append("meta_description", form.meta_description);

    try {
      setLoading(true);
      const res = await axios.post(`${url}/blog-create`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        alert("Blog created successfully!");
        router.push("/manage-blogs");
      }
    } catch (err) {
      console.error("Error creating blog:", err);
      alert("Failed to create blog");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4 p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-2xl font-semibold mb-6">Create Blog</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Title */}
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
          {errors.readTime && (
            <p className="text-red-500 text-sm">{errors.readTime}</p>
          )}
        </div>

        {/* Image */}
        <div>
          <label className="block mb-1 font-medium">Image</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          />
          {errors.image && <p className="text-red-500 text-sm">{errors.image}</p>}
        </div>

        {/* Meta Title */}
        <div>
          <label className="block mb-1 font-medium">Meta Title</label>
          <input
            type="text"
            name="meta_title"
            value={form.meta_title}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          />
          {errors.meta_title && (
            <p className="text-red-500 text-sm">{errors.meta_title}</p>
          )}
        </div>

        {/* Meta Keywords */}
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
            className="mt-2 text-white bg-blue-600 px-3 py-1 rounded"
          >
            Add Keyword
          </button>
          {errors.meta_keywords && (
            <p className="text-red-500 text-sm">{errors.meta_keywords}</p>
          )}
        </div>

        {/* Meta Description */}
        <div className="md:col-span-2">
          <label className="block mb-1 font-medium">Meta Description</label>
          <textarea
            name="meta_description"
            value={form.meta_description}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md min-h-[100px]"
          />
          {errors.meta_description && (
            <p className="text-red-500 text-sm">{errors.meta_description}</p>
          )}
        </div>

        {/* Short Description */}
        <div className="md:col-span-2">
          <label className="block mb-1 font-medium">Short Description</label>
          <textarea
            name="short_description"
            value={form.short_description}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md min-h-[120px]"
          />
          {errors.short_description && (
            <p className="text-red-500 text-sm">{errors.short_description}</p>
          )}
        </div>

        {/* Description (Jodit Editor) */}
        <div className="md:col-span-2">
          <label className="block mb-1 font-medium">Description</label>
          <JoditEditor
            ref={editor}
            value={form.description}
            tabIndex={1}
            onBlur={(newContent) => handleDescriptionChange(newContent)}
          />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description}</p>
          )}
        </div>

        {/* Submit */}
        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md"
          >
            {loading ? "Creating..." : "Create Blog"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateBlog;
