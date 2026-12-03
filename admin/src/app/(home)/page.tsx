"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import MediaMonthlyGraph from "@/components/MediaMonthlyGraph";
import CityTowerGraph from "@/components/CityTowerGraph";
import DashboardStats from "@/components/DashboardStats/DashboardStats";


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
      <DashboardStats/>
      <MediaMonthlyGraph/>
      <CityTowerGraph/>


    </div>
  );
}
