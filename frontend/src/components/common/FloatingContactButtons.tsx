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
        className="flex items-center justify-center w-14 h-14 rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 transition-colors"
      >
        <FaWhatsapp className="w-7 h-7" />
      </a>
      <a
        href={`tel:${PHONE_NUMBER}`}
        aria-label="Call us"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-gray-800 text-white shadow-lg hover:bg-gray-900 transition-colors"
      >
        <FaPhoneAlt className="w-6 h-6" />
      </a>
    </div>
  );
};

export default FloatingContactButtons;
