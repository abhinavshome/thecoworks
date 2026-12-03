"use client";

import { useEffect, useState } from "react";
import ContactUs from "@/components/ContactUs";

const ContactPopup = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setShowPopup(false);
  };

  if (!showPopup) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 p-4">
      <div className="relative w-full max-w-3xl bg-white rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-black">
          <h2 className="text-lg font-semibold text-white">Contact Us</h2>

          <button
            onClick={handleClose}
            className="text-xl text-white hover:text-gray-300"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <div className="max-h-[85vh] overflow-y-auto">
          <ContactUs />
        </div>
      </div>
    </div>
  );
};

export default ContactPopup;
