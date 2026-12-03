"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
const apiurl = process.env.NEXT_PUBLIC_BASE_URL;

const Create = () => {
  const [name, setName] = useState<string>("");
  const [url, setUrl] = useState<string>("");
  const [backlinkError, setBacklinkError] = useState<string>("");
  const [urlError, setUrlError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string>("");

  const router = useRouter();

  const validateName = (value: string) => {
    if (!value.trim()) {
      setBacklinkError("Name is required");
    } else if (value.trim().length < 3) {
      setBacklinkError("Name must be at least 3 characters");
    } else {
      setBacklinkError("");
    }
  };

  const validateUrl = (value: string) => {
    const urlPattern = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/[\w-./?%&=]*)?$/i;
    if (!value.trim()) {
      setUrlError("URL is required");
    } else if (!urlPattern.test(value.trim())) {
      setUrlError("Enter a valid URL (e.g., https://example.com)");
    } else {
      setUrlError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    validateName(name);
    validateUrl(url);

    if (backlinkError || urlError || !name.trim() || !url.trim()) return;

    try {
      setLoading(true);
      const response = await axios.post(`${apiurl}/backlink-create`, {
        name,
        url,
      });

      if (response.data.success) {
        setSuccessMessage("Backlink created successfully!");
        setTimeout(() => {
          setSuccessMessage("");
          router.push("/manage-backlink");
        }, 1000);
      }
    } catch (error) {
      console.error("Error creating backlink:", error);
      alert("Failed to create backlink");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4 p-4 bg-white shadow-md rounded-lg">
      <h1 className="text-xl font-semibold mb-4">Create Backlink</h1>

      {successMessage && (
        <div className="mb-4 text-green-600 bg-green-100 border border-green-300 rounded px-2 py-1">
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-gray-700 font-medium mb-1">
            Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              validateName(e.target.value);
            }}
            placeholder="Enter name"
            className={`w-full px-3 py-2 border ${
              backlinkError ? "border-red-500" : "border-gray-300"
            } rounded-md focus:outline-none focus:ring-2 ${
              backlinkError ? "focus:ring-red-400" : "focus:ring-blue-400"
            }`}
          />
          {backlinkError && (
            <p className="text-red-500 text-sm mt-1">{backlinkError}</p>
          )}
        </div>

        <div>
          <label htmlFor="url" className="block text-gray-700 font-medium mb-1">
            URL
          </label>
          <input
            type="url"
            id="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              validateUrl(e.target.value);
            }}
            placeholder="Enter URL"
            className={`w-full px-3 py-2 border ${
              urlError ? "border-red-500" : "border-gray-300"
            } rounded-md focus:outline-none focus:ring-2 ${
              urlError ? "focus:ring-red-400" : "focus:ring-blue-400"
            }`}
          />
          {urlError && <p className="text-red-500 text-sm mt-1">{urlError}</p>}
        </div>

        <button
          type="submit"
          disabled={loading || !!backlinkError || !!urlError || !name.trim() || !url.trim()}
          className="w-auto bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-md"
        >
          {loading ? "Creating..." : "Create Backlink"}
        </button>
      </form>
    </div>
  );
};

export default Create;
