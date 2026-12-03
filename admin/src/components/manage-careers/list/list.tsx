import React, { useEffect, useState } from "react";
import axios from "axios";
import { MdOutlineDelete, MdOutlineModeEditOutline } from "react-icons/md";
import Link from "next/link";
import { departments } from "../../../util/variableDefine"; // Adjust path if necessary

const url = process.env.NEXT_PUBLIC_BASE_URL;

interface Career {
  _id: string;
  title: string;
  slug: string;
  location: string;
  type: string;
  salary: string;
  jd: string;
  requirement: string[];
  responsibility: string[];
  department: number; // Department ID
  status: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

const List = () => {
  const [careers, setCareeers] = useState<Career[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>("");
  const [department, setDepartment] = useState<number | null>(null); // New state for department filter
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

  const limit = 10;

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${url}/career-get`, {
        params: {
          page,
          limit,
          search,
          department,  // Pass the selected department to the API
        },
      });

      if (response.data.success) {
        setCareeers(response.data.data);
        setTotalPages(response.data.pagination?.totalPages || 1);
      }
    } catch (error) {
      console.error("Error fetching careers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page, search, department]); // Add department to the dependencies

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleDepartmentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setDepartment(Number(e.target.value) || null); // Update department state
    setPage(1); // Reset to first page
  };

  const handlePrevPage = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
  };

  // Get department name by ID
  const getDepartmentName = (id: number) => {
    const dept = departments.find((dept) => dept.id === id);
    return dept ? dept.name : "Unknown Department";
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this Career?")) return;

    try {
      await axios.delete(`${url}/career-delete/${id}`);
      fetchData(); // Refresh the list after deletion
    } catch (error) {
      console.error("Error deleting career:", error);
    }
  };

  return (
    <div className="p-1">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <Link
          href="/manage-careers/create"
          className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-medium px-3 py-1 rounded-lg relative"
        >
          Create
          <span className="ml-2 text-red-700 bg-blue-100 text-sm font-bold px-2 py-0.5 rounded-full">
            {careers.length}
          </span>
        </Link>
      </div>

      {/* Search and Department Filter */}
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          value={search}
          onChange={handleSearchChange}
          placeholder="Search title..."
          className="w-full md:w-1/3 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <select
          value={department ?? ""}
          onChange={handleDepartmentChange}
          className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All Departments</option>
          {departments.map((dept) => (
            <option key={dept.id} value={dept.id}>
              {dept.name}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-md">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
          <thead className="bg-gray-100 text-gray-700 text-left text-sm">
            <tr>
              <th className="px-4 py-3 border-b">Title</th>
              <th className="px-4 py-3 border-b">Department</th>
              <th className="px-4 py-3 border-b">Type</th>
              <th className="px-4 py-3 border-b">Salary</th>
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
          ) : careers.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={3} className="text-center p-4">
                  No Careers found.
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {careers.map((cat) => (
                <tr
                  key={cat._id}
                  className="text-sm text-gray-700 hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-2 border-b">{cat.title}</td>
                  <td className="px-4 py-2 border-b">{getDepartmentName(cat.department)}</td>
                  <td className="px-4 py-2 border-b">{cat.type}</td>
                  <td className="px-4 py-2 border-b">{cat.salary}</td>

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
                      href={`/manage-careers/edit/${cat._id}`}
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
