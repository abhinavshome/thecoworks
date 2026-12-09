"use client";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

const PHONE_NUMBER = "9911232669";
const WHATSAPP_NUMBER = "919911232669";

const FloatingContactButtons = () => {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex items-center justify-center w-12 h-12 rounded-full bg-[#3eb889] text-white shadow-lg hover:bg-[#34a077] transition-colors"
      >
        <FaWhatsapp className="w-6 h-6" />
      </a>
      <a
        href={`tel:${PHONE_NUMBER}`}
        aria-label="Call us"
        className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-900 text-white shadow-lg hover:bg-gray-800 border border-gray-700 transition-colors"
      >
        <FaPhoneAlt className="w-5 h-5" />
      </a>
    </div>
  );
};

export default FloatingContactButtons;
