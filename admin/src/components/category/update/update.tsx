"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";

const url = process.env.NEXT_PUBLIC_BASE_URL;

const Update = () => {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [errors, setErrors] = useState<{
    category_name?: string;
    status?: string;
  }>({});

  const [category, setCategory] = useState({
    category_name: "",
    status: "",
  });

  const [loading, setLoading] = useState(false); // ⬅️ loading state

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const response = await axios.get(`${url}/category-get/${id}`);
        setCategory(response.data.data);
      } catch (error) {
        console.error("Error fetching media:", error);
      }
    };

    if (id) {
      fetchCategory();
    }
  }, [id]);

  const validate = () => {
    const newErrors: { category_name?: string; status?: string } = {};
    if (!category.category_name.trim()) {
      newErrors.category_name = "Category name is required.";
    }
    if (!category.status) {
      newErrors.status = "Please select a status.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      await axios.put(`${url}/category-update/${id}`, category);
      router.push("/category");
    } catch (error) {
      console.error("Error updating category:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setCategory((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  return (
    <div className="mt-4 p-4 bg-white shadow-md rounded-lg">
      <h1 className="text-1xl font-bold mb-4">Update Category</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Category Name */}
        <div>
          <label className="block text-gray-700 mb-2">Category Name</label>
          <input
            type="text"
            value={category.category_name}
            onChange={(e) => handleChange("category_name", e.target.value)}
            placeholder="Enter media name"
            className={`w-full p-2 border ${
              errors.category_name ? "border-red-500" : "border-gray-300"
            } rounded focus:outline-none focus:ring-2 focus:ring-blue-400`}
          />
          {errors.category_name && (
            <p className="text-red-500 text-sm mt-1">{errors.category_name}</p>
          )}
        </div>

        {/* Status */}
        <div>
          <label className="block text-gray-700 mb-2">Status</label>
          <select
            value={category.status}
            onChange={(e) => handleChange("status", e.target.value)}
            className={`w-full p-2 border ${
              errors.status ? "border-red-500" : "border-gray-300"
            } rounded focus:outline-none focus:ring-2 focus:ring-blue-400`}
          >
            <option value="">Select Status</option>
            <option value="1">Active</option>
            <option value="0">Inactive</option>
          </select>
          {errors.status && (
            <p className="text-red-500 text-sm mt-1">{errors.status}</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-auto px-3 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200 flex justify-center items-center"
            disabled={loading}
          >
            {loading ? (
              <svg
                className="animate-spin h-5 w-5 mr-3 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                ></path>
              </svg>
            ) : (
              "Update Category"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Update;
