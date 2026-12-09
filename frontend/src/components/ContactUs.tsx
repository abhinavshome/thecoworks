"use client";

import { useState } from "react";
import axios from "axios";

const url = process.env.NEXT_PUBLIC_BASE_URL;

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    company: "",
    interest: "",
    teamSize: "",
    description: "",
  });

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await axios.post(`${url}/contact-create`, {
        name: formData.name,
        phone: formData.mobile,
        email: formData.email,
        company_name: formData.company,
        team_size: formData.teamSize,
        type: formData.interest,
        description: formData.description,
      });

      setSuccessMessage("✅ Submitted Successfully!");
      setErrorMessage("");
      setFormData({
        name: "",
        mobile: "",
        email: "",
        company: "",
        interest: "",
        teamSize: "",
        description: "",
      });
    } catch {
      setErrorMessage("❌ Something went wrong.");
      setSuccessMessage("");
    }
  };

  return (
    <div className="flex justify-center w-full py-10 px-4 bg-[#f8fafb]">
      <div className="w-full max-w-2xl bg-white rounded-md border border-gray-200 shadow-sm p-6 sm:p-8">
        {/* Header */}
        <div className="mb-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Contact Us
          </h2>
          <div className="w-12 h-[3px] bg-[#3eb889] mx-auto mt-2.5" />
          <p className="mt-3 text-sm text-gray-500">
            Tell us your requirement and our experts will reach out shortly.
          </p>
        </div>

        {/* Alerts */}
        {successMessage && (
          <div className="p-3 mb-4 text-green-700 bg-green-100 rounded-lg">
            {successMessage}
          </div>
        )}

        {errorMessage && (
          <div className="p-3 mb-4 text-red-700 bg-red-100 rounded-lg">
            {errorMessage}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          {/* Name */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Full Name *
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-[#3eb889] focus:border-[#3eb889] focus:outline-none text-gray-900"
              placeholder="Enter Name"
            />
          </div>

          {/* Mobile */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Mobile Number *
            </label>
            <input
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-[#3eb889] focus:border-[#3eb889] focus:outline-none text-gray-900"
              placeholder="Enter Mobile Number"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-[#3eb889] focus:border-[#3eb889] focus:outline-none text-gray-900"
              placeholder="Enter Email"
            />
          </div>

          {/* Interest */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Interested In
            </label>
            <select
              name="interest"
              value={formData.interest}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-[#3eb889] focus:border-[#3eb889] focus:outline-none text-gray-900"
            >
              <option value="">Select Option</option>
              <option value="coworking">Coworking Space</option>
              <option value="private">Private Office</option>
              <option value="meeting">Meeting Room</option>
            </select>
          </div>

          {/* Company */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Company Name
            </label>
            <input
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-[#3eb889] focus:border-[#3eb889] focus:outline-none text-gray-900"
              placeholder="Enter Company Name"
            />
          </div>

          {/* Team Size */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Team Size
            </label>
            <select
              name="teamSize"
              value={formData.teamSize}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-[#3eb889] focus:border-[#3eb889] focus:outline-none text-gray-900"
            >
              <option value="">Select Team Size</option>
              <option value="1-5">1-5</option>
              <option value="6-20">6-20</option>
              <option value="21-50">21-50</option>
              <option value="50+">50+</option>
            </select>
          </div>

          {/* Description */}
          <div className="col-span-2">
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full h-24 p-3 border border-gray-300 rounded-sm resize-none focus:ring-2 focus:ring-[#3eb889] focus:border-[#3eb889] focus:outline-none text-gray-900"
            />
          </div>

          {/* Button */}
          <div className="col-span-2">
            <button
              type="submit"
              className="w-full py-3 font-semibold text-white transition bg-[#3eb889] rounded-sm hover:bg-[#34a077] cursor-pointer"
            >
              Request Callback
            </button>
          </div>
        </form>

        {/* Disclaimer Section */}
        <div className="mt-6 text-xs text-gray-600 leading-relaxed border-t pt-4">
          <p className="font-medium text-gray-700 mb-2">
            This website is currently under updation.
          </p>

          <p className="mb-2">
            Some information, including project details, pricing,
            specifications, or availability, may be incomplete, outdated, or
            subject to change.
          </p>

          <p className="mb-2">
            We sincerely apologize for any inconvenience this may cause and
            appreciate your patience while we enhance and improve our platform.
          </p>

          <p className="mb-2">
            For the most accurate and updated information, please contact our
            sales team directly.
          </p>

          <p className="mt-2">
            📞 <strong>Call:</strong> +91-9911232669 <br />
            📩 <strong>Email:</strong> marketing@skyez.in
          </p>

          <p className="mt-3">
            Please visit again soon for updated details. <br />
            Thank you for your understanding.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
