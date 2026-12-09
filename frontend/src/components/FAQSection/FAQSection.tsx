"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is The Coworks?",
    answer:
      "The Coworks is a workspace discovery and advisory platform offering curated coworking spaces, private offices, and managed office solutions for startups, teams, and enterprises.",
  },
  {
    question: "What services does The Coworks provide?",
    answer:
      "We help teams discover, compare, and book flexible desks, private cabins, meeting rooms, and custom managed offices — with zero brokerage and dedicated offline support.",
  },
  {
    question: "Who uses The Coworks?",
    answer:
      "Startups, hybrid workplaces, growing enterprises, and freelancers seeking flexible or managed workspace options across top Indian business districts use The Coworks.",
  },
  {
    question:
      "Is The Coworks just software, or do you also connect with real spaces?",
    answer:
      "The Coworks connects businesses directly with verified coworking operators and commercial office spaces, alongside planning tools and end-to-end tour and lease support.",
  },
  {
    question: "How does The Coworks help workspace partners with leads?",
    answer:
      "The Coworks enables workspace operators to list their properties, capture qualified inquiries and tour bookings, and grow occupancy with transparent lead tracking.",
  },
  {
    question: "Does The Coworks support multi-location or scaling teams?",
    answer:
      "Yes. Whether you need seats in one city or hub-and-spoke offices across Noida, Delhi, Gurgaon, Bangalore, Mumbai, and Pune, our team helps you scale smoothly.",
  },
  {
    question: "How can I get started with The Coworks?",
    answer:
      "Simply search by city or workspace type above, explore curated listings, or reach out via Contact Us to get tailored quotes and guided site visits.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#f8fafb] border-t border-gray-200 py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>
          <div className="w-12 h-[3px] bg-[#3eb889] mx-auto mt-3" />
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`bg-white rounded-md border transition-colors ${
                  isOpen
                    ? "border-[#3eb889] shadow-sm"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="w-full flex justify-between items-center gap-4 px-5 py-4 text-left text-base font-semibold text-gray-900 focus:outline-none cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 text-[#3eb889]"
                        : "text-gray-400"
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-4 text-gray-600 text-sm sm:text-base leading-relaxed border-t border-gray-100 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
