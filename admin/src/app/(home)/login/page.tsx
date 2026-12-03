"use client";

import Image from "next/image";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const apiUrl = process.env.NEXT_PUBLIC_BASE_URL;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email and Password are required.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${apiUrl}/admin-login`, {
        email,
        password,
      });

      const token = response.data.token;

      if (!token) {
        setError("Login failed. No token received.");
        setLoading(false);
        return;
      }
      localStorage.removeItem("adminTokenSkyez");
      localStorage.setItem("adminTokenSkyez", token);
      router.push("/");
    } catch (error: any) {
      console.error("Login error:", error);

      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else if (error.message) {
        setError(error.message);
      } else {
        setError("Something went wrong. Please try again.");
      }

      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* Left side background image */}
      <div className="relative hidden md:block">
        <Image
          src="/loginpanel1.webp"
          alt="Background"
          fill
          style={{ objectFit: "cover" }}
          priority
        />
        <div className="absolute inset-0 bg-blue-900 opacity-20" />
      </div>

      {/* Right side login form */}
      <div className="flex items-center justify-center bg-white">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md space-y-6 px-8 py-12"
        >
          <div className="flex justify-center">
            {/* <Image
              src="/logopinkadmin.png"
              alt="Rahane Media Logo"
              width={200}
              height={100}
            /> */}
            <h1 className="text-3xl text-gray-800">The Coworks</h1>
          </div>

          <h1 className="text-2xl font-medium text-gray-800 text-center">
            Login to Continue
          </h1>

          {error && <p className="text-red-600 text-center text-sm">{error}</p>}

          <div>
            <label className="block mb-1 text-gray-700">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@mail.com"
              className="w-full px-4 py-3 rounded-lg bg-white border border-sky-400 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-700">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 pr-12 rounded-lg bg-white border border-sky-500 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-600"
              >
                {showPassword ? (
                  // 👁️ Open Eye Icon
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M10 3C5 3 1.73 7.11 1.73 10s3.27 7 8.27 7 8.27-4.11 8.27-7S15 3 10 3zM10 15c-2.48 0-4.5-2.02-4.5-4.5S7.52 6 10 6s4.5 2.02 4.5 4.5S12.48 15 10 15zm0-7a2.5 2.5 0 100 5 2.5 2.5 0 000-5z" />
                  </svg>
                ) : (
                  // 🙈 Closed Eye Icon
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M4.03 3.97a.75.75 0 10-1.06 1.06l1.22 1.22C2.83 7.18 2 8.9 2 10c0 1.1.83 2.82 2.19 3.75A10.11 10.11 0 0010 16.5c1.57 0 3.07-.38 4.4-1.09l1.57 1.57a.75.75 0 101.06-1.06l-14-14zM10 14.5c-3.58 0-6.27-2.79-6.27-4.5 0-.53.27-1.22.84-1.91l1.58 1.58A3.5 3.5 0 0010 13.5c.59 0 1.14-.15 1.63-.41l1.39 1.39a7.1 7.1 0 01-3.02.62zM13.5 10c0-.59-.15-1.14-.41-1.63l1.86-1.86C16.22 7.71 17 9.29 17 10c0 1.1-.83 2.82-2.19 3.75L13.5 10z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 mt-4 bg-black text-white rounded-lg hover:bg-orange-500 transition flex items-center justify-center"
            disabled={loading}
          >
            {loading ? (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
            ) : (
              "Login"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
