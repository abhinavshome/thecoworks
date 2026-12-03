"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";

export default function DashboardStats() {
  const stats = [
    {
      label: "Requested Users",
      value: "595",
      change: "+5.2% from last month",
      icon: "👤",
      color: "text-blue-600",
    },
    {
      label: "Total Users",
      value: "92.5%",
      change: "+2.1% from last month",
      icon: "🎓",
      color: "text-green-600",
    },
    {
      label: "Total Listings",
      value: "3.4",
      change: "+0.2 from last month",
      icon: "🏅",
      color: "text-amber-600",
    },
    {
      label: "Total Property Enquiry ",
      value: "87%",
      change: "+3.8% from last month",
      icon: "🎯",
      color: "text-purple-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 mb-4">
      {stats.map((stat, index) => (
        <Card key={index} className="rounded-2xl">
          <CardContent className="flex flex-col gap-2 p-4">
            <div className="flex items-center justify-between">
              <span className={`text-2xl ${stat.color}`}>{stat.icon}</span>
              <ArrowUpRight className="text-green-500 h-4 w-4" />
            </div>
            <h3 className="text-sm text-gray-500">{stat.label}</h3>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-xs text-green-600">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
