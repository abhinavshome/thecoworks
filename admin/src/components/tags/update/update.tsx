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
    tag_name?: string;
    status?: string;
  }>({});

  const [tag, setTag] = useState({
    tag_name: "",
    status: "",
  });

  const [loading, setLoading] = useState(false); // ⬅️ loading state

  useEffect(() => {
    const fetchTag = async () => {
      try {
        const response = await axios.get(`${url}/tag-get/${id}`);
        setTag(response.data.data);
      } catch (error) {
        console.error("Error fetching tag:", error);
      }
    };

    if (id) {
      fetchTag();
    }
  }, [id]);

  const validate = () => {
    const newErrors: { tag_name?: string; status?: string } = {};
    if (!tag.tag_name.trim()) {
      newErrors.tag_name = "tag name is required.";
    }
    if (!tag.status) {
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
      await axios.put(`${url}/tag-update/${id}`, tag);
      router.push("/manage-tags");
    } catch (error) {
      console.error("Error updating tag:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setTag((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  return (
    <div className="mt-4 p-4 bg-white shadow-md rounded-lg">
      <h1 className="text-1xl font-bold mb-4">Update tag</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* tag Name */}
        <div>
          <label className="block text-gray-700 mb-2">tag Name</label>
          <input
            type="text"
            value={tag.tag_name}
            onChange={(e) => handleChange("tag_name", e.target.value)}
            placeholder="Enter tag name"
            className={`w-full p-2 border ${
              errors.tag_name ? "border-red-500" : "border-gray-300"
            } rounded focus:outline-none focus:ring-2 focus:ring-blue-400`}
          />
          {errors.tag_name && (
            <p className="text-red-500 text-sm mt-1">{errors.tag_name}</p>
          )}
        </div>

        {/* Status */}
        <div>
          <label className="block text-gray-700 mb-2">Status</label>
          <select
            value={tag.status}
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
              "Update Tag"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Update;
