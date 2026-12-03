"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaChevronRight } from "react-icons/fa";
import { MdOutlineDelete, MdOutlineModeEditOutline } from "react-icons/md";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";
const url = process.env.NEXT_PUBLIC_BASE_URL;
import { departments } from "../../../util/variableDefine"; // Adjust path if necessary

interface Applicant {
  _id: string;
  career_id: string;
  department_id: string;
  name: string;
  email: string;
  phone: number;
  resume: string;
  status: number;
  createdAt: string;
  updatedAt: string;
}

const List = () => {
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
    const [department, setDepartment] = useState<number | null>(null); // New state for department filter
  
  const router = useRouter();

  const limit = 10; // 👉 fixed 10 items per page


// const departments = [
//   { id: "", name: "All Departments" },
//   { id: "1", name: "Human Resources" },
//   { id: "2", name: "Engineering" },
//   { id: "3", name: "Marketing" },
//   { id: "4", name: "Sales" },
// ];


  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${url}/applicant-get`, {
        params: {
          page,
          limit,
          search,
          department_id: department || undefined, // ✅ use 'department_id' instead of 'department'
        },
      });      

      if (response.data.success) {
        setApplicants(response.data.data);
        setTotalPages(response.data.pagination?.totalPages || 1);
      }
    } catch (error) {
      console.error("Error fetching tags:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page, search,department]);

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

  // hanlde delete

  // const handleDelete = async (id: string) => {
  //   if (!confirm("Are you sure you want to delete this contact?")) return;

  //   try {
  //     await axios.delete(`${url}/tag-delete/${id}`);
  //     // After deleting, refresh the list
  //     fetchData();
  //   } catch (error) {
  //     console.error("Error deleting tag:", error);
  //   }
  // };

  // status update
  const handleStatusToggle = async (id: string) => {
    if (!confirm("Are you sure you want to Update this Applicant Status?"))
      return;
    try {
      const res = await axios.put(`${url}/applicant-status/${id}`);
      if (res.data.success) {
        fetchData();
      }
    } catch (err) {
      console.error("Failed to update status", err);
      alert("❌ Status update failed!");
    }
  };

  const handleDownloadExcel = async () => {
    try {
      const response = await axios.get(`${url}/applicant-get`, {
        params: {
          page: 1,
          limit: 10000, // High limit to fetch all contacts
        },
      });

      if (response.data.success) {
        const exportData = response.data.data.map((item: Applicant) => ({
          Name: item.name,
          Email: item.email,
          Phone: item.phone,
          Status: item.status ? "Connected" : "Not Connected",
          CreatedAt: new Date(item.createdAt).toLocaleString(),
          UpdatedAt: new Date(item.updatedAt).toLocaleString(),
        }));

        const worksheet = XLSX.utils.json_to_sheet(exportData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "applicants");

        XLSX.writeFile(workbook, "applicants.xlsx");
      }
    } catch (error) {
      console.error("Error downloading Excel:", error);
      alert("Failed to download Excel file.");
    }
  };

  const getDepartmentName = (id: any) => {
      const dept = departments.find((dept) => dept.id === id);
      return dept ? dept.name : "Unknown Department";
    };
  return (
    <div className="p-1">
      {/* Header */}
      <div className="flex items-center justify-between mb-4"></div>

      <div className="flex justify-end mb-4">
        <button
          onClick={handleDownloadExcel}
          className="bg-green-600 hover:bg-green-700 text-white font-medium px-2 py-2 rounded-md"
        >
          Download Applicants
        </button>
      </div>
      {/* Search */}
      <div className="mb-4 flex gap-4 flex-wrap items-center">
  <input
    type="text"
    value={search}
    onChange={handleSearchChange}
    placeholder="Search Contact..."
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
              <th className="px-4 py-3 border-b">Name</th>
              <th className="px-4 py-3 border-b">Email</th>
              <th className="px-4 py-3 border-b">Phone</th>
              <th className="px-4 py-3 border-b">Department</th>
              <th className="px-4 py-3 border-b">Resume</th>
              <th className="px-4 py-3 border-b">CreatedAt</th>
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
          ) : applicants.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={3} className="text-center p-4">
                  No Applicant found.
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {applicants.map((cat) => (
                <tr
                  key={cat._id}
                  className="text-sm text-gray-700 hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-2 border-b">{cat.name}</td>
                  <td className="px-4 py-2 border-b">{cat.email}</td>
                  <td className="px-4 py-2 border-b">{cat.phone}</td>
                  <td className="px-4 py-2 border-b">{getDepartmentName(cat.department_id)}</td>
                  <td className="px-4 py-2 border-b">
                    <a
                      href={cat.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="text-blue-600 hover:underline"
                    >
                      Download
                    </a>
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
                  {/* <td className="px-4 py-2 border-b">
                    {new Date(cat.updatedAt)
                      .toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                      .replace(/ /g, "-")}
                  </td> */}

                  <td className="px-4 py-2 border-b flex items-center gap-3">
                    {/* <Link
                      href={`/manage-tags/edit/${cat._id}`}
                      className="text-blue-500 hover:underline"
                    >
                      <MdOutlineModeEditOutline size={20} />
                    </Link>
                    <button
                      onClick={() => handleDelete(cat._id)}
                      className="text-red-500 ml-2"
                    >
                      <MdOutlineDelete size={20} />
                    </button> */}

                    <td className="px-4 py-2">
                      <span
                        title="Click to toggle status"
                        onClick={() => handleStatusToggle(cat._id)}
                        className={`cursor-pointer ${
                          cat.status
                            ? "text-white bg-green-600 rounded-md px-2 py-1.5"
                            : "text-white bg-red-600 rounded-md px-2 py-1.5"
                        } font-semibold bg-`}
                      >
                        {cat.status ? "Connected" : "Not Connected"}
                      </span>
                    </td>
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
