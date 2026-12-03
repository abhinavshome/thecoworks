"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaBuilding, FaClipboardList } from "react-icons/fa";
import { HiOutlineOfficeBuilding } from "react-icons/hi";
import Typewriter from "typewriter-effect";

const planTabs = [
  {
    label: "Coworking Office",
    listingType: "coworking",
    icon: <FaBuilding size={20} />,
  },
  {
    label: "Office Space",
    listingType: "office_space",
    icon: <FaClipboardList size={20} />,
  },
  // {
  //   label: "Managed Office",
  //   listingType: "managed_office",
  //   icon: <HiOutlineOfficeBuilding size={20} />,
  // },
];

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState(planTabs[0].label);
  const [city, setCity] = useState("Noida");
  const [searchText, setSearchText] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    const selectedTab = planTabs.find((tab) => tab.label === activeTab);
    router.push(
      `/filters?city=${encodeURIComponent(city)}&listing_type=${
        selectedTab?.listingType
      }&search=${encodeURIComponent(searchText)}`,
    );
  };

  return (
    <section
      className="relative min-h-[80vh] bg-cover bg-center text-white flex items-center justify-center px-4"
      style={{ backgroundImage: "url('/sliderImg/slider5.jpeg')" }}
    >
      <div className="absolute inset-0 z-0 bg-black/50" />

      <div className="relative z-10 flex flex-col items-center w-full max-w-6xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold mb-3 text-center text-white">
          <Typewriter
            options={{
              strings: [
                "Leasing. Design. Security",
                "AI-Powered Insights",
                "Flexible Workspaces",
              ],
              autoStart: true,
              loop: true,
            }}
          />
        </h1>
        <p className="text-center text-1xl max-w-2xl mb-6">
          TheCoworks maximizes commercial real estate success for enterprises
          and owners.{" "}
        </p>

        {/* Tabs */}
        <div className="flex flex-wrap gap-4 justify-center mb-6">
          {planTabs.map((tab) => (
            <button
              key={tab.label}
              onClick={() => setActiveTab(tab.label)}
              className={`flex items-center gap-2 px-5 py-2.5 text-sm md:text-base cursor-pointer rounded-md font-medium border transition-all duration-200 ${
                activeTab === tab.label
                  ? "bg-white text-gray-800 border-white"
                  : "bg-transparent text-white border-white hover:bg-white hover:text-black"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <p className="bg-[#f5f6fb] text-center text-black py-3 w-full max-w-3xl rounded-t-md font-medium text-sm md:text-base px-3">
          {activeTab === "Coworking Office"
            ? "Flexible shared workspaces for individuals and teams"
            : activeTab === "Office Space"
              ? "Private offices tailored to your needs"
              : "Fully serviced office solutions for enterprises"}
        </p>

        {/* Search Section */}
        <div className="flex flex-col md:flex-row flex-wrap gap-4 bg-white p-4 rounded-b-md shadow-lg w-full max-w-3xl items-stretch md:items-center justify-between text-black">
          {/* City Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm outline-none cursor-pointer w-full md:w-auto"
            >
              <option value="Noida">Noida</option>
              <option value="Delhi">Delhi</option>
              <option value="Greater Noida">Greater Noida</option>
              <option value="Gurgaon">Gurgaon</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Bangalore">Bangalore</option>
            </select>
          </div>

          {/* Search Input */}
          <div className="flex items-center border rounded-md px-3 py-2 w-full flex-1">
            <span className="text-gray-400 mr-2">🔍</span>
            <input
              type="text"
              placeholder={`Search workspaces in ${city}`}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full text-sm focus:outline-none"
            />
          </div>

          {/* CTA Button */}
          <button
            onClick={handleSearch}
            className="bg-gray-800 text-white px-6 py-2 rounded-md text-sm font-semibold hover:cursor-pointer w-full md:w-auto"
          >
            Search Space
          </button>
        </div>
      </div>
    </section>
  );
}
