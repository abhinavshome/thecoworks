"use client";
import { usePathname } from "next/navigation";
import Layout from "./Layout";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // List of routes where layout should NOT be applied
  const noLayoutRoutes = ["/login"];

  const isNoLayout = noLayoutRoutes.includes(pathname);

  return isNoLayout ? <>{children}</> : <Layout>{children}</Layout>;
}
