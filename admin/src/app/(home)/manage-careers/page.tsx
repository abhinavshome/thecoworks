"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import List from "@/components/manage-careers/list/list";
const page = () => {
  const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem("adminTokenSkyez");
    if (!token) {
      router.replace("/login");
    }
  }, [router]);
  return <div>
    <List/>
  </div>;
};

export default page;
