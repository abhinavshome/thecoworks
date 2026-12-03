"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

const url = process.env.NEXT_PUBLIC_BASE_URL;

const Page = () => {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  useEffect(() => {
    if (!slug) return;
    fetch(`${url}/listingslug/${slug}`)
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data?.city) {
          const city = json.data.city.toLowerCase().replace(/\s+/g, "-");
          router.replace(`/${city}/${slug}`);
        }
      })
      .catch((err) => console.error("Redirect error:", err));
  }, [slug]);

  return <p className="p-8 text-gray-500">Redirecting...</p>;
};

export default Page;
