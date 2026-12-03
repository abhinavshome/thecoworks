"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

const url = process.env.NEXT_PUBLIC_BASE_URL;

interface EditAdminProps {
  id: string;
}

const EditAdmin: React.FC<EditAdminProps> = ({ id }) => {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });
  const [permissions, setPermissions] = useState({
    blogs: false,
    listing: false,
  });
  const [status, setStatus] = useState<number>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const res = await axios.get(`${url}/admin-get/${id}`);
        if (res.data.success) {
          const d = res.data.data;
          setForm({
            name: d.name || "",
            email: d.email || "",
            mobile: d.mobile || "",
            password: "",
          });
          setPermissions({
            blogs: d.permissions?.blogs ?? false,
            listing: d.permissions?.listing ?? false,
          });
          setStatus(d.status ?? 1);
        }
      } catch (err) {
        console.error("Failed to fetch admin:", err);
      } finally {
        setFetching(false);
      }
    };
    fetchAdmin();
  }, [id]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    if (!form.mobile.trim()) newErrors.mobile = "Mobile is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePermissionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setPermissions((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload: Record<string, any> = {
      name: form.name,
      email: form.email,
      mobile: form.mobile,
      status,
      permissions,
    };
    if (form.password.trim()) {
      payload.password = form.password;
    }

    try {
      setLoading(true);
      const res = await axios.put(`${url}/admin-update/${id}`, payload);
      if (res.data.success) {
        alert("Sub Admin updated successfully!");
        router.push("/manage-admin");
      } else {
        alert(res.data.message || "Update failed");
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="mt-4 p-6 bg-white shadow-md rounded-lg text-center text-gray-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="mt-4 p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-2xl font-semibold mb-6">Update Sub Admin</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Name */}
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter name"
            className="w-full border px-3 py-2 rounded-md bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter email"
            className="w-full border px-3 py-2 rounded-md bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        {/* Mobile */}
        <div>
          <label className="block mb-1 font-medium">Mobile</label>
          <input
            type="tel"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            placeholder="Enter mobile number"
            className="w-full border px-3 py-2 rounded-md bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.mobile && <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>}
        </div>

        {/* Password */}
        <div>
          <label className="block mb-1 font-medium">
            New Password
            <span className="text-gray-400 text-xs font-normal ml-1">(leave blank to keep current)</span>
          </label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter new password"
            className="w-full border px-3 py-2 rounded-md bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Status */}
        <div className="md:col-span-2">
          <label className="block mb-2 font-medium">Account Status</label>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="status"
                value={1}
                checked={status === 1}
                onChange={() => setStatus(1)}
                className="accent-green-600"
              />
              <span className="text-green-700 font-medium">Active</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="status"
                value={0}
                checked={status === 0}
                onChange={() => setStatus(0)}
                className="accent-red-600"
              />
              <span className="text-red-600 font-medium">Suspended</span>
            </label>
          </div>
        </div>

        {/* Permissions */}
        <div className="md:col-span-2">
          <label className="block mb-3 font-medium">Permissions</label>
          <div className="flex flex-wrap gap-8">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                name="blogs"
                checked={permissions.blogs}
                onChange={handlePermissionChange}
                className="w-4 h-4 accent-blue-600"
              />
              <span>Blogs</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                name="listing"
                checked={permissions.listing}
                onChange={handlePermissionChange}
                className="w-4 h-4 accent-blue-600"
              />
              <span>Listing</span>
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="md:col-span-2 flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-2 px-6 rounded-md"
          >
            {loading ? "Updating..." : "Update Admin"}
          </button>
          <button
            type="button"
            onClick={() => router.push("/manage-admin")}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-6 rounded-md border"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditAdmin;
