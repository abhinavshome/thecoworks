'use client';
import React from 'react';

const Topbar1 = ({ isSidebarOpen }: { isSidebarOpen: boolean }) => {
  return (
    <div
      className={`fixed top-0 ${
        isSidebarOpen ? 'left-64 w-[calc(100%-16rem)]' : 'left-16 w-[calc(100%-4rem)]'
      } h-14 bg-black border-b shadow flex items-center justify-between px-6 z-40 transition-all duration-300`}
    >
      {/* You can add content here if needed */}
    </div>
  );
};

export default Topbar1;
