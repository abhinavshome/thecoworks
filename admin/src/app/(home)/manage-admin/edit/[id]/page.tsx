"use client";

import React, { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import EditAdmin from "@/components/manage-admin/edit/edit";

export default function EditAdminPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("adminTokenSkyez");
    if (!token) router.replace("/login");
  }, [router]);

  return (
    <div>
      <EditAdmin id={id} />
    </div>
  );
}
