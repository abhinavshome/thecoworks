"use client";
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

type CityData = {
  city: string;
  OfficeSpaces: number;
};

const data: CityData[] = [
  { city: "Delhi", OfficeSpaces: 270 },
  { city: "Noida", OfficeSpaces: 510 },
  { city: "Gurgaon", OfficeSpaces: 285 },
  { city: "Faridabad", OfficeSpaces: 195 },
  { city: "Ghaziabad", OfficeSpaces: 230 },
  { city: "Greater Noida", OfficeSpaces: 370 },
];

const CityTowerGraph: React.FC = () => {
  return (
    <div className="w-full h-[400px] bg-white p-2 rounded-lg">
      <h2 className="text-xl text-gray-800 font-bold text-center mb-2">
        Office Space Listings City Wise (2025)
      </h2>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
          <XAxis dataKey="city" angle={-15} textAnchor="end" height={60} />
          <YAxis />
          <Tooltip />
          <Bar dataKey="OfficeSpaces" fill="#4B5563" barSize={40} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CityTowerGraph;
