"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaChevronRight } from "react-icons/fa";
import { MdOutlineDelete, MdOutlineModeEditOutline } from "react-icons/md";
import Link from "next/link";

const url = process.env.NEXT_PUBLIC_BASE_URL;

interface Category {
  _id: string;
  category_name: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

const List = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

  const limit = 10; // 👉 fixed 10 items per page

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${url}/category-get`, {
        params: {
          page,
          limit,
          search,
        },
      });

      if (response.data.success) {
        setCategories(response.data.data);
        setTotalPages(response.data.pagination?.totalPages || 1);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page, search]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handlePrevPage = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
  };

  // hanlde delete

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category?")) return;

    try {
      await axios.delete(`${url}/category-delete/${id}`);
      // After deleting, refresh the list
      fetchData();
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  return (
    <div className="p-1">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <Link
          href="/category/create"
          className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-medium px-3 py-1 rounded-lg relative"
        >
          Create
          <span className="ml-2 text-red-700 bg-blue-100 text-sm font-bold px-2 py-0.5 rounded-full">
            {categories.length}
          </span>
        </Link>

        {/* <div className="flex items-center text-sm text-gray-600 space-x-2">
          <Link href="/" className="hover:underline text-blue-600">
            Dashboard
          </Link>
          <FaChevronRight className="text-xs" />
          <span className="text-gray-800 font-medium">Category</span>
        </div> */}
      </div>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          value={search}
          onChange={handleSearchChange}
          placeholder="Search for category"
          className="w-full md:w-1/3 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-md">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
          <thead className="bg-gray-100 text-gray-700 text-left text-sm">
            <tr>
              <th className="px-4 py-3 border-b">Name</th>
              <th className="px-4 py-3 border-b">Status</th>
              <th className="px-4 py-3 border-b">CreatedAt</th>
              <th className="px-4 py-3 border-b">UpdatedAt</th>
              <th className="px-4 py-3 border-b">Action</th>
            </tr>
          </thead>

          {loading ? (
            <tbody>
              <tr>
                <td colSpan={3} className="text-center p-4">
                  Loading...
                </td>
              </tr>
            </tbody>
          ) : categories.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={3} className="text-center p-4">
                  No media found.
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {categories.map((cat) => (
                <tr
                  key={cat._id}
                  className="text-sm text-gray-700 hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-2 border-b">{cat.category_name}</td>
                  <td className="px-4 py-2 border-b">
                    <span
                      className={
                        cat.status
                          ? "text-green-600 font-semibold"
                          : "text-red-600 font-semibold"
                      }
                    >
                      {cat.status ? "Active" : "Suspended"}
                    </span>
                  </td>
                  <td className="px-4 py-2 border-b">
                    {new Date(cat.createdAt)
                      .toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                      .replace(/ /g, "-")}
                  </td>
                  <td className="px-4 py-2 border-b">
                    {new Date(cat.updatedAt)
                      .toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                      .replace(/ /g, "-")}
                  </td>

                  <td className="px-4 py-2 border-b flex items-center gap-3">
                    <Link
                      href={`/category/edit/${cat._id}`}
                      className="text-blue-500 hover:underline"
                    >
                      <MdOutlineModeEditOutline size={20} />
                    </Link>
                    <button
                      onClick={() => handleDelete(cat._id)}
                      className="text-red-500 ml-2"
                    >
                      <MdOutlineDelete size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          )}
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center mt-4 space-x-2">
          <button
            onClick={handlePrevPage}
            disabled={page === 1}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded disabled:opacity-50"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-3 py-1 text-gray-700 font-medium rounded ${
                page === i + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={handleNextPage}
            disabled={page === totalPages}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default List;
