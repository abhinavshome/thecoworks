"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import CreateAdmin from "@/components/manage-users/create/create";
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
      <CreateAdmin/>
    </div>
  );
};

export default page;
