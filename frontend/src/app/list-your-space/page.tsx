"use client";

import React, { useState } from "react";
import axios from "axios";

type FormData = {
  type_establishment: string;
  name_establishment: string;
  ownership_type: string;
  city: string;
  name: string;
  email: string;
  phone: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;
const url = process.env.NEXT_PUBLIC_BASE_URL;

export default function RequestedUserForm() {
  const [formData, setFormData] = useState<FormData>({
    type_establishment: "",
    name_establishment: "",
    ownership_type: "",
    city: "",
    name: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // ✅ Validation function
  const validateField = (name: keyof FormData, value: string) => {
    let error = "";

    switch (name) {
      case "type_establishment":
      case "ownership_type":
      case "city":
        if (!value) error = "This field is required.";
        break;

      case "name_establishment":
      case "name":
        if (!value.trim()) error = "This field is required.";
        else if (value.length < 3) error = "Must be at least 3 characters.";
        break;

      case "email":
        if (!value) error = "Email is required.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          error = "Enter a valid email.";
        break;

      case "phone":
        if (!value) error = "Phone is required.";
        else if (!/^[0-9]{10}$/.test(value)) error = "Phone must be 10 digits.";
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  // ✅ Handle input change + validate live
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name as keyof FormData, value);
  };

  // ✅ Submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields before submit
    let formValid = true;
    (Object.keys(formData) as (keyof FormData)[]).forEach((key) => {
      validateField(key, formData[key]);
      if (!formData[key] || errors[key]) formValid = false;
    });

    if (!formValid) return;

    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post(`${url}/requesteduser-create`, formData, {
        headers: { "Content-Type": "application/json" },
      });
      setMessage(res.data.message || "Form submitted successfully!");
      setFormData({
        type_establishment: "",
        name_establishment: "",
        ownership_type: "",
        city: "",
        name: "",
        email: "",
        phone: "",
      });
    } catch (error: any) {
      console.error("Error:", error);
      setMessage(error.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white rounded-2xl shadow-md text-black">
      {/* Heading + Description */}
      <div className="text-center mb-6">
        <h2 className="text-3xl font-semibold text-gray-800">
          Become a The Coworks Partner
        </h2>
        <p className="mt-2 text-gray-600 text-lg">
          Thanks for your interest in becoming a The Coworks partner. Please
          share a few details below to help us understand the viability of your
          space and connect with you.
        </p>
      </div>

      {message && <p className="mb-4 text-center text-blue-600">{message}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Type of Establishment */}
        <div>
          <label className="block mb-1 font-medium">
            Type of Establishment
          </label>
          <select
            name="type_establishment"
            value={formData.type_establishment}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
          >
            <option value="">Select type</option>
            <option value="Restaurant">Restaurant</option>
            <option value="Cafe">Cafe</option>
            <option value="Coworking">Coworking</option>
            <option value="Office Space">Office Space</option>
            <option value="Business Center">Business Center</option>
            <option value="Bare Shell">Bare Shell</option>
          </select>
          {errors.type_establishment && (
            <p className="text-red-600 text-sm">{errors.type_establishment}</p>
          )}
        </div>

        {/* Name of Establishment */}
        <div>
          <label className="block mb-1 font-medium">
            Name of Establishment
          </label>
          <input
            type="text"
            name="name_establishment"
            value={formData.name_establishment}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
            placeholder="Enter Your Establishment"
          />
          {errors.name_establishment && (
            <p className="text-red-600 text-sm">{errors.name_establishment}</p>
          )}
        </div>

        {/* Ownership Type */}
        <div>
          <label className="block mb-1 font-medium">Ownership Type</label>
          <select
            name="ownership_type"
            value={formData.ownership_type}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
          >
            <option value="">Select ownership</option>
            <option value="Owned">Owned</option>
            <option value="Leased">Leased</option>
            <option value="Rented">Rented</option>
          </select>
          {errors.ownership_type && (
            <p className="text-red-600 text-sm">{errors.ownership_type}</p>
          )}
        </div>

        {/* City */}
        <div>
          <label className="block mb-1 font-medium">City</label>
          <select
            name="city"
            value={formData.city}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
          >
            <option value="">Select city</option>
            <option value="Delhi">Delhi</option>
            <option value="Noida">Noida</option>
            <option value="Gurgaon">Gurgaon</option>
            <option value="Greater Noida">Greater Noida</option>
            <option value="Ghaziabad">Ghaziabad</option>
            <option value="Lucknow">Lucknow</option>
            <option value="Mumbai">Mumbai</option>
          </select>
          {errors.city && <p className="text-red-600 text-sm">{errors.city}</p>}
        </div>

        {/* Name */}
        <div>
          <label className="block mb-1 font-medium">Your Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
            placeholder="Enter Your Name"
          />
          {errors.name && <p className="text-red-600 text-sm">{errors.name}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
            placeholder="Enter Your Email"
          />
          {errors.email && (
            <p className="text-red-600 text-sm">{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block mb-1 font-medium">Phone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-2"
            placeholder="Enter Your Phone"
          />
          {errors.phone && (
            <p className="text-red-600 text-sm">{errors.phone}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#3eb889] text-white font-semibold p-3 rounded-sm hover:bg-[#34a077] transition cursor-pointer"
        >
          {loading ? "Submitting..." : "Let's Collaborate!"}
        </button>
      </form>
    </div>
  );
}
