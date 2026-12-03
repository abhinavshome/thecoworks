"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

const BacklinkUpdate = () => {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [errors, setErrors] = useState<{
    name?: string;
    url?: string;
    status?: string;
  }>({});

  const [backlink, setBacklink] = useState({
    name: "",
    url: "",
    status: "",
  });

  const [loading, setLoading] = useState(false);

  // Fetch backlink data
  useEffect(() => {
    const fetchBacklink = async () => {
      try {
        const response = await axios.get(`${baseUrl}/backlink-get/${id}`);
        setBacklink(response.data.data);
      } catch (error) {
        console.error("Error fetching backlink:", error);
      }
    };

    if (id) {
      fetchBacklink();
    }
  }, [id]);

  // Validate form inputs
  const validate = () => {
    const newErrors: { name?: string; url?: string; status?: string } = {};
    if (!backlink.name.trim()) {
      newErrors.name = "Backlink name is required.";
    }
    if (!backlink.url.trim()) {
      newErrors.url = "Backlink URL is required.";
    } else if (
      !/^(https?:\/\/)?([\w.-]+)\.([a-z]{2,})([\/\w .-]*)*\/?$/.test(backlink.url)
    ) {
      newErrors.url = "Enter a valid URL.";
    }
    if (!backlink.status) {
      newErrors.status = "Please select a status.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      await axios.put(`${baseUrl}/backlink-update/${id}`, backlink);
      router.push("/manage-backlink");
    } catch (error) {
      console.error("Error updating backlink:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setBacklink((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  return (
    <div className="mt-4 p-4 bg-white shadow-md rounded-lg">
      <h1 className="text-1xl font-bold mb-4">Update Backlink</h1>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Backlink Name */}
        <div>
          <label className="block text-gray-700 mb-2">Backlink Name</label>
          <input
            type="text"
            value={backlink.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Enter backlink name"
            className={`w-full p-2 border ${
              errors.name ? "border-red-500" : "border-gray-300"
            } rounded focus:outline-none focus:ring-2 focus:ring-blue-400`}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* URL */}
        <div>
          <label className="block text-gray-700 mb-2">Backlink URL</label>
          <input
            type="text"
            value={backlink.url}
            onChange={(e) => handleChange("url", e.target.value)}
            placeholder="Enter backlink URL"
            className={`w-full p-2 border ${
              errors.url ? "border-red-500" : "border-gray-300"
            } rounded focus:outline-none focus:ring-2 focus:ring-blue-400`}
          />
          {errors.url && (
            <p className="text-red-500 text-sm mt-1">{errors.url}</p>
          )}
        </div>

        {/* Status */}
        <div>
          <label className="block text-gray-700 mb-2">Status</label>
          <select
            value={backlink.status}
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
              "Update Backlink"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BacklinkUpdate;
