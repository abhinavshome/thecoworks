"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { MdOutlineDelete, MdOutlineModeEditOutline } from "react-icons/md";
import Link from "next/link";
const url = process.env.NEXT_PUBLIC_BASE_URL;

interface User {
  _id: string;
  type_establishment: string;
  name_establishment: string;
  ownership_type: string;
  name: string;
  email: string;
  phone: number;
  city: number;
  status: number;
  createdAt: string;
  updatedAt: string;
}

const List = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${url}/requesteduser-get`);

      if (response.data.success) {
        setUsers(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
      await axios.delete(`${url}/requesteduser-delete/${id}`);
      fetchData();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  return (
    <div className="p-1">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3
          className="inline-flex items-center  text-black font-medium px-3 py-1 rounded-lg"
        >
          Requested Users
          <span className="ml-2 text-red-700 bg-blue-100 text-sm font-bold px-2 py-0.5 rounded-full">
            {users.length}
          </span>
        </h3>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-md">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
          <thead className="bg-gray-100 text-gray-700 text-left text-sm">
            <tr>
              <th className="px-4 py-3 border-b">Establishment Type</th>
              <th className="px-4 py-3 border-b">Establishment Name</th>
              <th className="px-4 py-3 border-b">Ownership Type</th>

              <th className="px-4 py-3 border-b">Name</th>
              <th className="px-4 py-3 border-b">Email</th>
              <th className="px-4 py-3 border-b">Phone</th>
              <th className="px-4 py-3 border-b">City</th>

              <th className="px-4 py-3 border-b">Status</th>
              <th className="px-4 py-3 border-b">CreatedAt</th>
              <th className="px-4 py-3 border-b">UpdatedAt</th>
              <th className="px-4 py-3 border-b">Action</th>
            </tr>
          </thead>

          {loading ? (
            <tbody>
              <tr>
                <td colSpan={7} className="text-center p-4">
                  Loading...
                </td>
              </tr>
            </tbody>
          ) : users.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={7} className="text-center p-4">
                  No Users found.
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {users.map((user) => (
                <tr
                  key={user._id}
                  className="text-sm text-gray-700 hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-2 border-b">{user?.type_establishment}</td>
                  <td className="px-4 py-2 border-b">{user?.name_establishment}</td>
                  <td className="px-4 py-2 border-b">{user?.ownership_type}</td>
                  <td className="px-4 py-2 border-b">{user?.name}</td>

                  <td className="px-4 py-2 border-b">{user?.email}</td>
                  <td className="px-4 py-2 border-b">{user?.phone}</td>
                  <td className="px-4 py-2 border-b">{user?.city}</td>

                  {/* <td className="px-4 py-2 border-b">
                    {user.role_id === 2
                      ? "Account"
                      : user.role_id === 3
                      ? "Sales"
                      : user.role_id === 4
                      ? "Manager"
                      : "Support"}
                  </td> */}
                  <td className="px-4 py-2 border-b">
                    <span
                      className={
                        user.status === 1
                          ? "text-green-600 font-semibold"
                          : "text-red-600 font-semibold"
                      }
                    >
                      {user.status === 1 ? "Active" : "Suspended"}
                    </span>
                  </td>
                  <td className="px-4 py-2 border-b">
                    {new Date(user.createdAt)
                      .toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                      .replace(/ /g, "-")}
                  </td>
                  <td className="px-4 py-2 border-b">
                    {new Date(user.updatedAt)
                      .toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                      .replace(/ /g, "-")}
                  </td>

                  <td className="px-4 py-5 border-b flex items-center gap-3">
                    {/* <Link
                      href={`/user/edit/${user._id}`}
                      className="text-blue-500 hover:underline"
                    >
                      <MdOutlineModeEditOutline size={20} />
                    </Link> */}
                    <button
                      onClick={() => handleDelete(user._id)}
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
    </div>
  );
};

export default List;
