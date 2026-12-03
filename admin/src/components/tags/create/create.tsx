"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
const url = process.env.NEXT_PUBLIC_BASE_URL;

const Create = () => {
  const [tagName, setTagName] = useState<string>("");
  const [tagError, setTagError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  const validateTagName = (name: string) => {
    if (!name.trim()) {
      setTagError("Tag name is required");
    } else if (name.trim().length < 3) {
      setTagError("Tag name must be at least 3 characters");
    } else {
      setTagError(""); // No error
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    validateTagName(tagName);

    if (tagError || !tagName.trim()) {
      return; // Don't submit if error
    }

    try {
      setLoading(true);
      const response = await axios.post(`${url}/tag-create`, {
        tag_name: tagName,
      });

      if (response.data.success) {
        alert("Tag created successfully!");
        router.push("/manage-tags");
      }
    } catch (error) {
      console.error("Error creating tag:", error);
      alert("Failed to create tag");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4 p-4 bg-white shadow-md rounded-lg">
      <h1 className="text-1xl font-semibold mb-4">Create Tag</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="tagName"
            className="block text-gray-700 font-medium mb-1"
          >
            Tag Name
          </label>
          <input
            type="text"
            id="tagName"
            value={tagName}
            onChange={(e) => {
              setTagName(e.target.value);
              validateTagName(e.target.value);
            }}
            placeholder="Enter tag name"
            className={`w-full px-3 py-2 border ${
              tagError ? "border-red-500" : "border-gray-300"
            } rounded-md focus:outline-none focus:ring-2 ${
              tagError ? "focus:ring-red-400" : "focus:ring-blue-400"
            }`}
          />
          {tagError && (
            <p className="text-red-500 text-sm mt-1">{tagError}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading || !!tagError || !tagName.trim()}
          className="w-auto bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-md"
        >
          {loading ? "Creating..." : "Create Tag"}
        </button>
      </form>
    </div>
  );
};

export default Create;
