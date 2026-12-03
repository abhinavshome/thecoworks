"use client";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  {
    question: "What is The Coworks?",
    answer:
      "The Coworks is a community-first platform offering coworking space management tools and flexible workspace solutions for operators and members alike.",
  },
  {
    question: "What services does The Coworks provide?",
    answer:
      "We offer tools for booking desks, meeting rooms, event spaces, managing memberships, billing, analytics, and lead tracking — all in one platform.",
  },
  {
    question: "Who uses The Coworks?",
    answer:
      "Coworking space operators, hybrid workplaces, incubators, and freelancers or teams seeking flexible workspace options use The Coworks to manage and book spaces.",
  },
  {
    question: "Is The Coworks just software, or do you also operate coworking spaces?",
    answer:
      "The Coworks primarily provides the software and operational layer — enabling coworking spaces to manage operations. In some cases, we may partner with operators or integrate with real spaces.",
  },
  {
    question: "How does The Coworks help with marketing and lead flow?",
    answer:
      "The Coworks enables you to capture leads from your website (tours, bookings, inquiries), track sources, and optimize your marketing — all while keeping your domain and brand front and center. :contentReference[oaicite:2]{index=2}",
  },
  {
    question: "Does The Coworks support multi-location or scaling?",
    answer:
      "Yes. The Coworks is built to support multiple locations, scalable growth, and managing workspace operations across sites.",
  },
  {
    question: "How can I get started with The Coworks?",
    answer:
      "You can request a demo or connect with our team via our website to explore how The Coworks fits your workspace needs, or start with a trial of our platform.",
  },
];



export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-[86rem] mx-auto px-4 py-12">
      <h2 className="lg:text-4xl md:text-3xl sm:text-2xl font-bold text-center mb-8 text-black">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-sm shadow-blue-50 border border-gray-100 overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center px-6 py-4 text-left text-lg font-medium text-gray-800 focus:outline-none"
            >
              {faq.question}
              <FaChevronDown
                className={`transform transition-transform duration-300 ${
                  openIndex === index ? "rotate-180 text-gray-500" : "text-gray-400"
                }`}
              />
            </button>

            {openIndex === index && (
              <div className="px-6 pb-4 text-gray-600 text-base">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
