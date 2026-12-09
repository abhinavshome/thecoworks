"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";

const url = process.env.NEXT_PUBLIC_BASE_URL;

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<any>({});
  const [globalError, setGlobalError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const validate = () => {
    const newErrors: any = {};
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors((prev: any) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setGlobalError("");
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await axios.post(`${url}/user-login`, formData);

      if (res.data.success && res.data.token) {
        localStorage.removeItem("userTokenSkyezSumit");
        localStorage.setItem("userTokenSkyezSumit", res.data.token);
        window.location.href = "/";
      } else {
        setGlobalError(res.data.message || "Login failed");
      }
    } catch (err) {
      setGlobalError("Something went wrong. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* LEFT IMAGE SECTION */}
      <div className="hidden md:flex w-5/5 items-center justify-center relative">
        <img
          src="/login-user.webp"
          alt="Login Banner"
          className="h-full w-full object-cover opacity-90"
        />
        <div className="absolute inset-0 "></div>
      </div>

      {/* RIGHT FORM SECTION */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-6 bg-white">
        <div className="max-w-md w-full space-y-6">
          <h2 className="text-2xl font-bold text-center text-gray-800">
            Sign In to Continue
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-[#3eb889] focus:border-[#3eb889] text-gray-900"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-sm p-3 focus:outline-none focus:ring-2 focus:ring-[#3eb889] focus:border-[#3eb889] text-gray-900"
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {globalError && (
              <p className="text-red-500 text-center text-sm">{globalError}</p>
            )}

            <button
              type="submit"
              className="w-full bg-[#3eb889] text-white font-semibold py-3 rounded-sm hover:bg-[#34a077] transition disabled:opacity-50 cursor-pointer"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Continue"}
            </button>

            <div className="flex justify-between text-sm text-gray-600 mt-3">
              <p>
                Don’t have an account?{" "}
                <Link href="/list-your-space" className="text-[#3eb889] font-medium hover:underline">
                  Sign Up
                </Link>
              </p>
              {/* <Link href="/forgot-password" className="text-blue-600 hover:underline">
                Forgot Password
              </Link> */}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
