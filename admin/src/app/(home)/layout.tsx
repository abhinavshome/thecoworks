import "../globals.css";
import Layout from "@/components/common/Layout";
import LayoutWrapper from "@/components/common/LayoutWrapper";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

// This file runs only on server, so use client-side layout split
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <link rel="icon" type="image/png" href="/favicon.png"/>
      <body>
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
