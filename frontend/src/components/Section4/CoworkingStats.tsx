import React from "react";

const stats = [
  { label: "Seats delivered", value: "10,000+" },
  { label: "Verified properties", value: "1,000+" },
  { label: "Corporate clients", value: "1,000+" },
  { label: "Account managers", value: "50+" },
];

export default function CoworkingStats() {
  return (
    <section className="bg-[#f8fafb] border-y border-gray-200 py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Delivering premium Coworking, Office, and Managed Spaces across India
        </h2>
        <div className="w-12 h-[3px] bg-[#3eb889] mx-auto mt-3 mb-10" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-white border border-gray-200 rounded-md p-6 sm:p-8 shadow-sm">
          {stats.map((item) => (
            <div key={item.label} className="text-center px-2">
              <p className="text-2xl sm:text-3xl font-bold text-[#3eb889]">
                {item.value}
              </p>
              <p className="text-sm font-medium text-gray-600 mt-1">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
