"use client";

import React, { useEffect, useState } from "react";

interface Backlink {
  _id: string;
  name: string;
  url: string;
}
const url = process.env.NEXT_PUBLIC_BASE_URL;

const Backlinks: React.FC = () => {
  const [links, setLinks] = useState<Backlink[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${url}/backlink-get?page=1&limit=50`);
        const json = await res.json();
        if (json.success && json.data) {
          setLinks(json.data);
        }
      } catch (error) {
        console.error("Error fetching backlinks:", error);
      }
    };
    fetchData();
  }, []);

  if (links.length === 0) return null;

  return (
    <div className="bg-gray-950 border-t border-gray-800 py-5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-x-2 gap-y-1 text-gray-500 text-xs leading-relaxed">
        {links.map((link, index) => (
          <React.Fragment key={link._id}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#42be8d] transition-colors"
            >
              {link.name}
            </a>
            {index < links.length - 1 && <span aria-hidden="true">·</span>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Backlinks;
