"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import Topbar1 from "./Topbar1";
import "@/app/globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], weight: ["500", "700"] });

export interface AdminProfile {
  role_id: number;
  permissions?: {
    blogs?: boolean;
    listing?: boolean;
  };
}

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const router = useRouter();

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  useEffect(() => {
    const checkSession = async () => {
      const token = localStorage.getItem("adminTokenSkyez");
      if (!token) {
        router.push("/login");
        return;
      }

      // Use cached profile immediately so Sidebar renders without waiting for API
      const cached = localStorage.getItem("adminProfileSkyez");
      if (cached) {
        try {
          setProfile(JSON.parse(cached));
        } catch {}
      }

      try {
        const apiUrl = process.env.NEXT_PUBLIC_BASE_URL;
        const res = await axios.get(`${apiUrl}/admin-me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data: AdminProfile = res.data.data;
        localStorage.setItem("adminProfileSkyez", JSON.stringify(data));
        setProfile(data);
      } catch {
        localStorage.removeItem("adminTokenSkyez");
        localStorage.removeItem("adminProfileSkyez");
        router.push("/login");
      }
    };

    checkSession();
  }, [router]);

  return (
    <div className={`flex ${inter.className}`}>
      <Sidebar isOpen={isSidebarOpen} profile={profile} />
      <div className="flex-1 transition-all duration-300">
        <Topbar1 isSidebarOpen={isSidebarOpen} />
        <Topbar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        <main
          className={`pt-24 p-6 transition-all duration-300 ${
            isSidebarOpen ? "ml-64" : "ml-16"
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
