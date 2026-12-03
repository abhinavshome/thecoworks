"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Create from "@/components/listing/create/page";

const Page = () => {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("adminTokenSkyez");
    if (!token) {
      router.replace("/login");
    }
  }, [router]);

  return (
    <div>
      <Create />
    </div>
  );
};

export default Page;
