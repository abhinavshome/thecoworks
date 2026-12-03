"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";

const url = process.env.NEXT_PUBLIC_BASE_URL;

interface Lead {
  _id: string;
  p_id: {
    _id: string;
    title: string;
    slug: string;
    city: string;
  } | null;
  name: string;
  email: string;
  phone: string;
  status: number;
  createdAt: string;
}

const List = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);

  const limit = 10;

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${url}/lead-get`, {
        params: { page, limit, search },
      });
      if (response.data.success) {
        setLeads(response.data.data);
        setTotalPages(response.data.pagination?.totalPages || 1);
        setTotal(response.data.pagination?.total || 0);
      }
    } catch (error) {
      console.error("Error fetching leads:", error);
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

  const handleStatusToggle = async (id: string) => {
    if (!confirm("Update lead status?")) return;
    try {
      const res = await axios.put(`${url}/lead-status/${id}`);
      if (res.data.success) fetchData();
    } catch (err) {
      console.error("Failed to update status", err);
      alert("Status update failed!");
    }
  };

  const handleDownloadExcel = async () => {
    try {
      const response = await axios.get(`${url}/lead-get`, {
        params: { page: 1, limit: 10000 },
      });
      if (response.data.success) {
        const exportData = response.data.data.map((item: Lead) => ({
          Name: item.name,
          Email: item.email,
          Phone: item.phone,
          Property: item.p_id?.title || "N/A",
          City: item.p_id?.city || "N/A",
          Status: item.status ? "Connected" : "Not Connected",
          SubmittedAt: new Date(item.createdAt).toLocaleString(),
        }));
        const worksheet = XLSX.utils.json_to_sheet(exportData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Leads");
        XLSX.writeFile(workbook, "property-leads.xlsx");
      }
    } catch (error) {
      console.error("Error downloading Excel:", error);
      alert("Failed to download Excel file.");
    }
  };

  return (
    <div className="p-1">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-700">
          Property Wise Enquiry{" "}
          <span className="text-sm text-gray-400 font-normal">({total} total)</span>
        </h2>
        <button
          onClick={handleDownloadExcel}
          className="bg-green-600 hover:bg-green-700 text-white font-medium px-3 py-2 rounded-md text-sm"
        >
          Download Excel
        </button>
      </div>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          value={search}
          onChange={handleSearchChange}
          placeholder="Search by name..."
          className="w-full md:w-1/3 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-md">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
          <thead className="bg-gray-100 text-gray-700 text-left text-sm">
            <tr>
              <th className="px-4 py-3 border-b">#</th>
              <th className="px-4 py-3 border-b">Name</th>
              <th className="px-4 py-3 border-b">Email</th>
              <th className="px-4 py-3 border-b">Phone</th>
              <th className="px-4 py-3 border-b">Property</th>
              <th className="px-4 py-3 border-b">City</th>
              <th className="px-4 py-3 border-b">Submitted</th>
              <th className="px-4 py-3 border-b">Status</th>
            </tr>
          </thead>

          {loading ? (
            <tbody>
              <tr>
                <td colSpan={8} className="text-center p-6 text-gray-500">
                  Loading...
                </td>
              </tr>
            </tbody>
          ) : leads.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={8} className="text-center p-6 text-gray-500">
                  No leads found.
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {leads.map((lead, idx) => (
                <tr
                  key={lead._id}
                  className="text-sm text-gray-700 hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-2 border-b text-gray-400">
                    {(page - 1) * limit + idx + 1}
                  </td>
                  <td className="px-4 py-2 border-b font-medium">{lead.name}</td>
                  <td className="px-4 py-2 border-b">{lead.email}</td>
                  <td className="px-4 py-2 border-b">{lead.phone}</td>
                  <td className="px-4 py-2 border-b">
                    {lead.p_id ? (
                      <span className="text-blue-600 font-medium">
                        {lead.p_id.title}
                      </span>
                    ) : (
                      <span className="text-gray-400 italic">Deleted</span>
                    )}
                  </td>
                  <td className="px-4 py-2 border-b">{lead.p_id?.city || "—"}</td>
                  <td className="px-4 py-2 border-b">
                    {new Date(lead.createdAt)
                      .toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                      .replace(/ /g, "-")}
                  </td>
                  <td className="px-4 py-2 border-b">
                    <span
                      title="Click to toggle status"
                      onClick={() => handleStatusToggle(lead._id)}
                      className={`cursor-pointer text-white text-xs font-semibold px-2 py-1.5 rounded-md ${
                        lead.status
                          ? "bg-green-600"
                          : "bg-red-500"
                      }`}
                    >
                      {lead.status ? "Connected" : "Not Connected"}
                    </span>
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
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded disabled:opacity-50 text-sm"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-3 py-1 text-sm font-medium rounded ${
                page === i + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300 text-gray-700"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded disabled:opacity-50 text-sm"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default List;
