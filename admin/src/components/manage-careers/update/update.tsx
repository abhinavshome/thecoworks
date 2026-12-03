"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";
import { departments } from "../../../util/variableDefine"; // Adjust path if necessary

const url = process.env.NEXT_PUBLIC_BASE_URL;

interface CareerForm {
  title: string;
  location: string;
  type: string;
  salary: string;
  jd: string;
  requirement: string[];
  responsibility: string[];
  department: string;
  status: string;
}

const Update = () => {
  const [form, setForm] = useState<CareerForm>({
    title: "",
    location: "",
    type: "",
    salary: "",
    jd: "",
    requirement: [""],
    responsibility: [""],
    department: "",
    status: "", // Added status to the form state
  });

  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Get the career ID from the URL parameters
  const params = useParams();
  const careerId = params.id as string;

  // Fetch existing career data on mount
  useEffect(() => {
    const fetchCareerData = async () => {
      try {
        const response = await axios.get(`${url}/career-get/${careerId}`);

        // Ensure that the response data is in the expected structure
        if (response.data && response.data.success) {
          const data = response.data.data; // Adjust if your API returns data in a different structure

          setForm({
            title: data.title || "",
            location: data.location || "",
            type: data.type || "",
            salary: data.salary || "",
            jd: data.jd || "",
            requirement: data.requirement || [""],
            responsibility: data.responsibility || [""],
            department: data.department || "",
            status: data.status || "", // Set the status from the fetched data
          });
        } else {
          throw new Error("Failed to fetch career data.");
        }
      } catch (error) {
        console.error("Error fetching career data:", error);
        alert("Failed to fetch career data");
      }
    };

    fetchCareerData();
  }, [careerId]);

  const validate = () => {
    const newErrors: any = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    if (!form.location.trim()) newErrors.location = "Location is required";
    if (!form.type.trim()) newErrors.type = "Job type is required";
    if (!form.salary.trim()) newErrors.salary = "Salary is required";
    if (!form.jd.trim()) newErrors.jd = "Job description is required";
    if (!form.department) newErrors.department = "Department is required";
    if (!form.status) newErrors.status = "Status is required"; // Validate status field
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
    index?: number,
    field?: string
  ) => {
    const { name, value } = e.target;
    if (name === "requirement" || name === "responsibility") {
      const updatedArray = [...form[name as keyof typeof form]];
      updatedArray[index || 0] = value;
      setForm((prevForm) => ({
        ...prevForm,
        [name]: updatedArray,
      }));
    } else {
      setForm((prevForm) => ({
        ...prevForm,
        [name]: value,
      }));
    }
  };

  const handleAdd = (field: "requirement" | "responsibility") => {
    setForm((prevForm) => ({
      ...prevForm,
      [field]: [...prevForm[field], ""],
    }));
  };

  const handleRemove = (
    field: "requirement" | "responsibility",
    index: number
  ) => {
    const updatedArray = [...form[field]];
    updatedArray.splice(index, 1);
    setForm((prevForm) => ({
      ...prevForm,
      [field]: updatedArray,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      const response = await axios.put(
        `${url}/career-update/${careerId}`,
        form
      );
      if (response.data.success) {
        alert("Career updated successfully!");
        router.push("/manage-careers");
      }
    } catch (error) {
      console.error("Error updating career:", error);
      alert("Failed to update career");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4 p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-2xl font-semibold mb-6">Update Career</h1>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Title */}
        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          />
          {errors.title && (
            <p className="text-red-500 text-sm">{errors.title}</p>
          )}
        </div>

        {/* Location */}
        <div>
          <label className="block mb-1 font-medium">Location</label>
          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          />
          {errors.location && (
            <p className="text-red-500 text-sm">{errors.location}</p>
          )}
        </div>

        {/* Job Type */}
        <div>
          <label className="block mb-1 font-medium">Job Type</label>
          <input
            type="text"
            name="type"
            value={form.type}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          />
          {errors.type && <p className="text-red-500 text-sm">{errors.type}</p>}
        </div>

        {/* Salary */}
        <div>
          <label className="block mb-1 font-medium">Salary</label>
          <input
            type="text"
            name="salary"
            value={form.salary}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          />
          {errors.salary && (
            <p className="text-red-500 text-sm">{errors.salary}</p>
          )}
        </div>

        {/* Requirements */}
        {/* Requirements */}
        <div>
          <label className="block mb-1 font-medium">Requirements</label>
          {form.requirement.map((req, index) => (
            <div key={index} className="flex flex-col items-start gap-2 mb-3">
              <input
                type="text"
                name="requirement"
                value={req}
                onChange={(e) => handleChange(e, index, "requirement")}
                placeholder="Requirement"
                className="w-full border px-3 py-2 rounded-md"
              />
              {form.requirement.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemove("requirement", index)}
                  className="text-red-500 mt-2"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => handleAdd("requirement")}
            className="text-white bg-blue-700 px-3 rounded-md"
          >
            Add
          </button>
        </div>

        {/* Responsibilities */}
        <div>
          <label className="block mb-1 font-medium">Responsibilities</label>
          {form.responsibility.map((resp, index) => (
            <div key={index} className="flex flex-col items-start gap-2 mb-3">
              <input
                type="text"
                name="responsibility"
                value={resp}
                onChange={(e) => handleChange(e, index, "responsibility")}
                placeholder="Responsibility"
                className="w-full border px-3 py-2 rounded-md"
              />
              {form.responsibility.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemove("responsibility", index)}
                  className="text-red-500 mt-2"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => handleAdd("responsibility")}
            className="text-white bg-blue-700 px-3 rounded-md"
          >
            Add
          </button>
        </div>

        {/* Department */}
        <div>
          <label className="block mb-1 font-medium">Department</label>
          <select
            name="department"
            value={form.department}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          >
            <option value="">Select a department</option>
            {departments.map((department, index) => (
              // Ensure that you're using department.name for the option text
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>

          {errors.department && (
            <p className="text-red-500 text-sm">{errors.department}</p>
          )}
        </div>

        {/* Status */}
        <div>
          <label className="block mb-1 font-medium">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md"
          >
            <option value="">Select status</option>
            <option value="1">Active</option>
            <option value="0">Inactive</option>
          </select>
          {errors.status && (
            <p className="text-red-500 text-sm">{errors.status}</p>
          )}
        </div>

        {/* Job Description */}
        <div className="md:col-span-2">
          <label className="block mb-1 font-medium">Job Description</label>
          <textarea
            name="jd"
            value={form.jd}
            onChange={handleChange}
            rows={4}
            className="w-full border px-3 py-2 rounded-md"
          />
          {errors.jd && <p className="text-red-500 text-sm">{errors.jd}</p>}
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-md disabled:bg-gray-400"
          >
            {loading ? "Updating..." : "Update Career"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Update;
