"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Update from "@/components/manage-careers/update/update";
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
      <Update />
    </div>
  );
};

export default page;
