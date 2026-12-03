"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import List from "@/components/Listing/get/list";

export default function Page() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("userTokenSkyezSumit");
    if (!token) {
      router.replace("/login");
    }
  }, [router]);

  return (
    <div>
      <List />
      {/* <h1>Listing Dashboard</h1> */}
    </div>
  );
}
