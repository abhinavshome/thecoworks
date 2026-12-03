"use client";

import Link from "next/link";
import { useState } from "react";
import { FaRegUser } from "react-icons/fa6";

export default function UserMenu() {
  const [activeModal, setActiveModal] = useState<"login" | "signup" | null>(null);

  // Handle successful login/signup
  const handleSubmit = (type: "login" | "signup") => {
    // after login/signup close modal
    setActiveModal(null);
  };

  return (
    <div className="relative">
      {/* User Icon */}
      <button
        className="px-4 py-2 rounded font-semibold flex items-center"
        onClick={() => setActiveModal("login")} // default open login on click
      >
        <FaRegUser size={24}  className="cursor-pointer"/>

      </button>

      {/* Overlay + Modal */}
      {activeModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[999]">
          <div className="bg-white rounded-2xl shadow-lg p-8 w-[550px] relative">
            {/* Close Button */}
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-3 right-3 text-gray-600 hover:text-black cursor-pointer"
            >
              ✕
            </button>

            {/* Login Form */}
            {activeModal === "login" && (
              <>
                <h2 className="text-2xl font-bold mb-6 text-center text-black">Login</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit("login");
                  }}
                  className="space-y-4"
                >
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-black text-black"
                  />
                  <input
                    type="password"
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-1 focus:ring-black text-black"
                  />
                  <button
                    type="submit"
                    className="w-full bg-black text-white py-3 rounded-lg font-semibold"
                  >
                    Login
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
