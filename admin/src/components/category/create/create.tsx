"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
const url = process.env.NEXT_PUBLIC_BASE_URL;

const Create = () => {
  const [categoryName, setCategoryName] = useState<string>("");
  const [categoryError, setCategoryError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  const validateCategoryName = (name: string) => {
    if (!name.trim()) {
      setCategoryError("category name is required");
    } else if (name.trim().length < 3) {
      setCategoryError("category name must be at least 3 characters");
    } else {
      setCategoryError(""); // No error
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    validateCategoryName(categoryName);

    if (categoryError || !categoryName.trim()) {
      return; // Don't submit if error
    }

    try {
      setLoading(true);
      const response = await axios.post(`${url}/category-create`, {
        category_name: categoryName,
      });

      if (response.data.success) {
        alert("Category Type Created Successfully!");
        router.push("/category");
      }
    } catch (error) {
      console.error("Error creating category:", error);
      alert("Failed to create category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4 p-4 bg-white shadow-md rounded-lg">
      <h1 className="text-1xl font-semibold mb-4">Create Category</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="categoryName"
            className="block text-gray-700 font-medium mb-1"
          >
            Media Name
          </label>
          <input
            type="text"
            id="categoryName"
            value={categoryName}
            onChange={(e) => {
              setCategoryName(e.target.value);
              validateCategoryName(e.target.value);
            }}
            placeholder="Enter Category Name"
            className={`w-full px-3 py-2 border ${
              categoryError ? "border-red-500" : "border-gray-300"
            } rounded-md focus:outline-none focus:ring-2 ${
              categoryError ? "focus:ring-red-400" : "focus:ring-blue-400"
            }`}
          />
          {categoryError && (
            <p className="text-red-500 text-sm mt-1">{categoryError}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading || !!categoryError || !categoryName.trim()}
          className="w-auto bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-md"
        >
          {loading ? "Creating..." : "Create Category"}
        </button>
      </form>
    </div>
  );
};

export default Create;
