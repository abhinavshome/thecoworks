"use client";

import { useState } from "react";
import axios from "axios";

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

  const [errors, setErrors] = useState<any>({});
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const url = process.env.NEXT_PUBLIC_BASE_URL;

  // Validation logic
  const validateField = (name: string, value: string) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required.";
        break;
      case "mobile":
        if (!/^[6-9]\d{9}$/.test(value))
          return "Enter a valid 10-digit mobile number.";
        break;
      case "email":
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          return "Enter a valid email address.";
        break;
      case "interest":
        if (!value) return "Please select an interest.";
        break;
      default:
        return "";
    }
    return "";
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value });

    // validate live
    const errorMsg = validateField(name, value);
    setErrors({ ...errors, [name]: errorMsg });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // validate all fields before submit
    const newErrors: any = {};
    Object.keys(formData).forEach((key) => {
      const errorMsg = validateField(key, (formData as any)[key]);
      if (errorMsg) newErrors[key] = errorMsg;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const payload = {
        name: formData.name,
        phone: formData.mobile,
        email: formData.email,
        company_name: formData.company,
        team_size: formData.teamSize,
        type: formData.interest,
        description: formData.description,
      };

      await axios.post(`${url}/contact-create`, payload);

      setSuccessMessage("✅ Your request has been submitted successfully!");
      setErrorMessage("");
      setErrors({});

      // clear form
      setFormData({
        name: "",
        mobile: "",
        email: "",
        company: "",
        interest: "",
        teamSize: "",
        description: "",
      });

      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      setErrorMessage("❌ Failed to submit. Please try again.");
      setTimeout(() => setErrorMessage(""), 3000);
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div
        className="relative h-[200px] md:h-[200px] w-full flex items-center justify-center"
        style={{
          backgroundImage: `url('/sliderImg/slider1.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <h1 className="relative z-10 text-4xl font-bold text-white md:text-5xl">
          CONTACT US
        </h1>
      </div>

      {/* Contact Form & Info Section */}
      <div className="flex items-center justify-center w-full min-h-screen px-6 py-12 bg-gray-50">
        <div className="grid w-full max-w-6xl grid-cols-1 gap-12 md:grid-cols-2">
          {/* Left Form */}
          <div>
            <h2 className="mb-2 text-3xl font-bold text-gray-900">
              Share your requirement
            </h2>
            <p className="mb-8 text-gray-600">
              Tell us your requirements and our workspace experts will reach out
              to you at the earliest.
            </p>

            {successMessage && (
              <div className="p-3 mb-4 text-green-700 bg-green-100 rounded-md">
                {successMessage}
              </div>
            )}
            {errorMessage && (
              <div className="p-3 mb-4 text-red-700 bg-red-100 rounded-md">
                {errorMessage}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-4 md:grid-cols-2"
            >
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="*Name"
                  className={`border p-3 rounded-md text-black w-full focus:outline-none focus:ring-2 ${
                    errors.name
                      ? "border-red-500 focus:ring-red-400"
                      : "border-gray-300 focus:ring-gray-500"
                  }`}
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name}</p>
                )}
              </div>

              <div>
                <input
                  type="tel"
                  name="mobile"
                  placeholder="*Mobile number"
                  className={`border p-3 rounded-md text-black w-full focus:outline-none focus:ring-2 ${
                    errors.mobile
                      ? "border-red-500 focus:ring-red-400"
                      : "border-gray-300 focus:ring-gray-500"
                  }`}
                  value={formData.mobile}
                  onChange={handleChange}
                />
                {errors.mobile && (
                  <p className="text-sm text-red-500">{errors.mobile}</p>
                )}
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="*Email"
                  className={`border p-3 rounded-md text-black w-full focus:outline-none focus:ring-2 ${
                    errors.email
                      ? "border-red-500 focus:ring-red-400"
                      : "border-gray-300 focus:ring-gray-500"
                  }`}
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email}</p>
                )}
              </div>

              <div>
                <select
                  name="interest"
                  className={`border p-3 rounded-md w-full text-black focus:outline-none focus:ring-2 ${
                    errors.interest
                      ? "border-red-500 focus:ring-red-400"
                      : "border-gray-300 focus:ring-gray-500"
                  }`}
                  value={formData.interest}
                  onChange={handleChange}
                >
                  <option value="">I am interested in</option>
                  <option value="coworking">Coworking Space</option>
                  <option value="private">Private Office</option>
                  <option value="meeting">Meeting Room</option>
                </select>
                {errors.interest && (
                  <p className="text-sm text-red-500">{errors.interest}</p>
                )}
              </div>

              <input
                type="text"
                name="company"
                placeholder="Company Name"
                className="w-full p-3 text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500"
                value={formData.company}
                onChange={handleChange}
              />

              <select
                name="teamSize"
                className="w-full p-3 text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-500"
                value={formData.teamSize}
                onChange={handleChange}
              >
                <option value="">Select team size</option>
                <option value="1-5">1-5</option>
                <option value="6-20">6-20</option>
                <option value="21-50">21-50</option>
                <option value="50+">50+</option>
              </select>

              <div className="col-span-2">
                <textarea
                  name="description"
                  placeholder="Tell us more about your requirements..."
                  className="w-full p-3 text-black border border-gray-300 rounded-md resize-none h-28 focus:outline-none focus:ring-2 focus:ring-gray-500"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div className="col-span-2">
                <button
                  type="submit"
                  disabled={Object.values(errors).some((err) => err)}
                  className={`w-full py-3 rounded-md transition-all cursor-pointer ${
                    Object.values(errors).some((err) => err)
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gray-800 text-white hover:bg-gray-700"
                  }`}
                >
                  Request Callback
                </button>
              </div>
            </form>
          </div>

          {/* Right Info Section */}
          <div className="mt-4 space-y-8 text-gray-700">
            <div>
              <h3 className="font-semibold text-gray-900">Call us</h3>
              <p className="text-sm text-gray-500">Mon - Sat, 10 am to 8 pm</p>
              <a
                href="tel:+919205006361"
                className="font-medium text-gray-600 hover:underline"
              >
                +91 8800 590 244
              </a>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">Email us</h3>
              <a
                href="mailto:helllo@thecoworks.com"
                className="font-medium text-gray-600 hover:underline"
              >
                helllo@thecoworks.com
              </a>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">Address</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                📍 318, Third Floor, Tower 3, Golden I, Greater Noida West,
                Uttar Pradesh
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                Any other questions?
              </h3>
              <a href="#" className="font-medium text-gray-600 hover:underline">
                Check out our FAQ section
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
