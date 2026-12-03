"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import CreateBlog from "@/components/blogs/create/create";
const page = () => {
  const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem("adminTokenSkyez");
    if (!token) {
      router.replace("/login");
    }
  }, [router]);
  return (
    <div>
      <CreateBlog />
    </div>
  );
};

export default page;
