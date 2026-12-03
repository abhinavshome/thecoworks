"use client";
import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import { FiMoon, FiMaximize2 } from "react-icons/fi";
import { IoMdLogOut } from "react-icons/io";
import useLogout from "@/hooks/useLogout";

const Topbar = ({
  isSidebarOpen,
  toggleSidebar,
}: {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}) => {
  const logout = useLogout(); // ✅ Moved inside component
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error("Fullscreen error:", err);
      });
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div
      className={`fixed top-3 ${
        isSidebarOpen
          ? "left-64 w-[calc(100%-16rem)]"
          : "left-16 w-[calc(100%-4rem)]"
      } h-16 bg-white dark:bg-gray-800 border-b shadow flex items-center justify-between px-6 z-40 transition-all duration-300 rounded-t-2xl`}
    >
      <div className="flex items-center gap-4">
        <FaBars
          className="text-xl cursor-pointer text-gray-600 dark:text-gray-300"
          onClick={toggleSidebar}
        />
      </div>
      <div className="flex items-center gap-6 text-gray-600 dark:text-gray-300">
        <FiMoon className="cursor-pointer text-xl" onClick={toggleDarkMode} />
        <FiMaximize2
          className="cursor-pointer text-xl"
          onClick={toggleFullscreen}
        />
        <IoMdLogOut
          onClick={logout}
          className="w-7 h-7 cursor-pointer text-red-500"
          title="Logout"
        />
      </div>
    </div>
  );
};

export default Topbar;
