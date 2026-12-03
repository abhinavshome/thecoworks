'use client';

import React, { useEffect } from "react";
import Create from "@/components/category/create/create";
import { useRouter } from "next/navigation";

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
