"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import CreateCareer from "@/components/manage-careers/create/create";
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
      <CreateCareer />
    </div>
  );
};

export default page;
