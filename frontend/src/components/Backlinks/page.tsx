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

  return (
    <div className="bg-black  text-center p-6 ">
      <div className="flex flex-wrap gap-1 text-gray-500 text-sm leading-relaxed md:mx-20">
        {links.map((link, index) => (
          <React.Fragment key={link._id}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {link.name}
            </a>
            {index < links.length - 1 && <span>·</span>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Backlinks;
