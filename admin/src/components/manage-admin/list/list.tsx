"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { MdOutlineDelete, MdOutlineModeEditOutline } from "react-icons/md";
import Link from "next/link";

const url = process.env.NEXT_PUBLIC_BASE_URL;

interface Permissions {
  blogs: boolean;
  listing: boolean;
}

interface Admin {
  _id: string;
  name: string;
  email: string;
  mobile: string;
  role_id: number;
  status: number;
  permissions: Permissions;
  createdAt: string;
  updatedAt: string;
}

const List = () => {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${url}/admin-get`);
      if (response.data.success) {
        setAdmins(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching admins:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this sub admin?")) return;
    try {
      await axios.delete(`${url}/admin-delete/${id}`);
      fetchData();
    } catch (error) {
      console.error("Error deleting sub admin:", error);
    }
  };

  const handleToggleSuspend = async (admin: Admin) => {
    const newStatus = admin.status === 1 ? 0 : 1;
    const confirmMsg =
      newStatus === 0
        ? `Suspend ${admin.name}? They will be logged out on next refresh.`
        : `Activate ${admin.name}?`;
    if (!confirm(confirmMsg)) return;

    try {
      setTogglingId(admin._id);
      await axios.put(`${url}/admin-update/${admin._id}`, { status: newStatus });
      fetchData();
    } catch (error) {
      console.error("Error updating status:", error);
    } finally {
      setTogglingId(null);
    }
  };

  const formatDate = (dateStr: string) =>
    new Date(dateStr)
      .toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
      .replace(/ /g, "-");

  const formatPermissions = (permissions: Permissions) => {
    const list: string[] = [];
    if (permissions?.blogs) list.push("Blogs");
    if (permissions?.listing) list.push("Listing");
    return list.length > 0 ? list.join(", ") : "None";
  };

  return (
    <div className="p-1">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <Link
          href="/manage-admin/create"
          className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-medium px-3 py-1 rounded-lg"
        >
          Create SubAdmin
          <span className="ml-2 text-red-700 bg-blue-100 text-sm font-bold px-2 py-0.5 rounded-full">
            {admins.length}
          </span>
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-md">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
          <thead className="bg-gray-100 text-gray-700 text-left text-sm">
            <tr>
              <th className="px-4 py-3 border-b">Name</th>
              <th className="px-4 py-3 border-b">Email</th>
              <th className="px-4 py-3 border-b">Mobile</th>
              <th className="px-4 py-3 border-b">Permissions</th>
              <th className="px-4 py-3 border-b">Status</th>
              <th className="px-4 py-3 border-b">Created</th>
              <th className="px-4 py-3 border-b">Action</th>
            </tr>
          </thead>

          {loading ? (
            <tbody>
              <tr>
                <td colSpan={7} className="text-center p-4">Loading...</td>
              </tr>
            </tbody>
          ) : admins.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={7} className="text-center p-4">No sub admins found.</td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {admins.map((admin) => (
                <tr key={admin._id} className="text-sm text-gray-700 hover:bg-gray-50 transition">
                  <td className="px-4 py-2 border-b font-medium">{admin.name}</td>
                  <td className="px-4 py-2 border-b">{admin.email}</td>
                  <td className="px-4 py-2 border-b">{admin.mobile || "—"}</td>
                  <td className="px-4 py-2 border-b">
                    <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">
                      {formatPermissions(admin.permissions)}
                    </span>
                  </td>
                  <td className="px-4 py-2 border-b">
                    <span
                      className={
                        admin.status === 1
                          ? "text-green-600 font-semibold"
                          : "text-red-600 font-semibold"
                      }
                    >
                      {admin.status === 1 ? "Active" : "Suspended"}
                    </span>
                  </td>
                  <td className="px-4 py-2 border-b">{formatDate(admin.createdAt)}</td>
                  <td className="px-4 py-2 border-b">
                    <div className="flex items-center gap-3">
                      {/* Edit */}
                      <Link
                        href={`/manage-admin/edit/${admin._id}`}
                        className="text-blue-500 hover:text-blue-700"
                        title="Edit"
                      >
                        <MdOutlineModeEditOutline size={20} />
                      </Link>

                      {/* Suspend / Activate toggle */}
                      <button
                        onClick={() => handleToggleSuspend(admin)}
                        disabled={togglingId === admin._id}
                        className={`text-xs font-medium px-2 py-1 rounded-md border transition ${
                          admin.status === 1
                            ? "border-orange-400 text-orange-600 hover:bg-orange-50"
                            : "border-green-400 text-green-600 hover:bg-green-50"
                        } disabled:opacity-50`}
                      >
                        {togglingId === admin._id
                          ? "..."
                          : admin.status === 1
                          ? "Suspend"
                          : "Activate"}
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => handleDelete(admin._id)}
                        className="text-red-500 hover:text-red-700"
                        title="Delete"
                      >
                        <MdOutlineDelete size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          )}
        </table>
      </div>
    </div>
  );
};

export default List;
