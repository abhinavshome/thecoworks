import React from "react";

const stats = [
  { label: "Seats delivered", value: "10,000+" },
  { label: "Verified properties", value: "1,000+" },
  { label: "Corporate clients", value: "1,000+" },
  { label: "Account managers", value: "50+" },
  // { label: "Cities in India", value: "10+" },
];

export default function CoworkingStats() {
  return (
    <section className="mx-auto px-4 py-10 text-center">
      <h2 className="text-xl sm:text-1xl lg:text-2xl font-semibold text-gray-900 mb-7">
        Delivering premium Coworking, Office, and Managed Spaces across India.
      </h2>

      {/* <p className="text-sm sm:text-base text-gray-600 mb-8 max-w-2xl mx-auto">
        Powered by ANAROCK Group – Most trusted real-estate consultancy with over 1800 professionals and 80,000+ channel partners.
      </p> */}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 bg-gray-100 rounded-lg p-6">
        {stats.map((item, index) => (
          <div key={index} className="text-center">
            <p className="text-xl font-semibold text-gray-800">{item.value}</p>
            <p className="text-sm text-gray-600">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
