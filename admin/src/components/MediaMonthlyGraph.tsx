"use client";
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type MonthlyData = {
  month: string;
  CoworkingListing: number;
};

const data: MonthlyData[] = [
  { month: "Jan", CoworkingListing: 120 },
  { month: "Feb", CoworkingListing: 98 },
  { month: "Mar", CoworkingListing: 160 },
  { month: "Apr", CoworkingListing: 180 },
  { month: "May", CoworkingListing: 150 },
  { month: "Jun", CoworkingListing: 200 },
  { month: "Jul", CoworkingListing: 170 },
  { month: "Aug", CoworkingListing: 20 },
  { month: "Sep", CoworkingListing: 240 },
  { month: "Oct", CoworkingListing: 300 },
  { month: "Nov", CoworkingListing: 180 },
  { month: "Dec", CoworkingListing: 300 },
];

const MediaMonthlyGraph: React.FC = () => {
  return (
    <div className="w-full h-[350px] bg-white p-2 rounded-lg">
      <h2 className="text-xl text-gray-800 font-bold text-center mb-2">
        Monthly Coworking Listings (2025)
      </h2>
      <ResponsiveContainer width="100%" height="90%">
        <LineChart
          data={data}
          margin={{ top: 5, right: 30, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="CoworkingListing"
            stroke="#4B5563" // Pink Line
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MediaMonthlyGraph;
