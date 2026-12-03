"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { MdOutlineDelete, MdOutlineModeEditOutline } from "react-icons/md";
import Link from "next/link";

const url = process.env.NEXT_PUBLIC_BASE_URL;

interface Backlink {
  _id: string;
  name: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

const List = () => {
  const [backlinks, setBacklinks] = useState<Backlink[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [successMessage, setSuccessMessage] = useState<string>("");

  const limit = 10;

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${url}/backlink-get`, {
        params: { page, limit, search },
      });

      if (response.data.success) {
        setBacklinks(response.data.data);
        setTotalPages(response.data.pagination?.totalPages || 1);
      }
    } catch (error) {
      console.error("Error fetching backlinks:", error);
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

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this backlink?")) return;

    try {
      await axios.delete(`${url}/backlink-delete/${id}`);
      setSuccessMessage("Backlink deleted successfully!");
      setTimeout(() => setSuccessMessage(""), 1000);
      fetchData();
    } catch (error) {
      console.error("Error deleting backlink:", error);
    }
  };

  return (
    <div className="p-1">
      

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <Link
          href="/manage-backlink/create"
          className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-medium px-3 py-1 rounded-lg relative"
        >
          Create
          <span className="ml-2 text-red-700 bg-blue-100 text-sm font-bold px-2 py-0.5 rounded-full">
            {backlinks.length}
          </span>
        </Link>
      </div>
      {/* Success Message */}
      {successMessage && (
        <div className="mb-4 text-red-600 bg-red-100 border border-red-300 rounded px-2 py-1">
          {successMessage}
        </div>
      )}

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
                <td colSpan={5} className="text-center p-4">
                  Loading...
                </td>
              </tr>
            </tbody>
          ) : backlinks.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={5} className="text-center p-4">
                  No backlinks found.
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {backlinks.map((cat) => (
                <tr
                  key={cat._id}
                  className="text-sm text-gray-700 hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-2 border-b">{cat.name}</td>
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
                      href={`/manage-backlink/edit/${cat._id}`}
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
