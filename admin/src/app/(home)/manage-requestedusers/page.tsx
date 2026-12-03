"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import List from "@/components/manage-requestedusers/list/list";
export default function Page() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("adminTokenSkyez");

    if (!token) {
      router.replace("/login");
    }
  }, [router]);

  return (
    <div>
      <List />
    </div>
  );
}
