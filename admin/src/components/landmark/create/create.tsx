"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

const url = process.env.NEXT_PUBLIC_BASE_URL;

const Create = () => {
  const [cityName, setCityName] = useState<string>("");
  const [landmarkName, setLandmarkName] = useState<string>("");

  const [landmarkError, setLandmarkError] = useState<string>("");
  const [cityError, setCityError] = useState<string>("");

  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  const validateLandmarkName = (name: string) => {
    if (!name.trim()) {
      setLandmarkError("Landmark name is required");
    } else if (name.trim().length < 3) {
      setLandmarkError("Landmark name must be at least 3 characters");
    } else {
      setLandmarkError("");
    }
  };

  const validateCityName = (name: string) => {
    if (!name.trim()) {
      setCityError("City is required");
    } else {
      setCityError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    validateLandmarkName(landmarkName);
    validateCityName(cityName);

    if (landmarkError || !landmarkName.trim()) return;
    if (cityError || !cityName.trim()) return;

    try {
      setLoading(true);
      const response = await axios.post(`${url}/landmark-create`, {
        city: cityName,
        landmark: landmarkName,
      });

      if (response.data.success) {
        alert("Landmark created successfully!");
        router.push("/manage-landmark");
      } else {
        alert(response.data.message || "Failed to create landmark");
      }
    } catch (error) {
      console.error("Error creating landmark:", error);
      alert("Failed to create landmark");
    } finally {
      setLoading(false);
    }
  };

  const popularCities = [
    "Mumbai",
    "Delhi",
    "Noida",
    "Gurgaon",
    "Greater Noida",
    "Ghaziabad",
    "Bengaluru",
    "Hyderabad",
    "Chennai",
    "Pune",
    "Kolkata",
    "Ahmedabad",
    "Jaipur",
    "Lucknow",
  ];

  return (
    <div className="mt-4 p-4 bg-white shadow-md rounded-lg">
      <h1 className="text-1xl font-semibold mb-4">Create Landmark</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* City Dropdown */}
        <div>
          <label
            htmlFor="cityName"
            className="block text-gray-700 font-medium mb-1"
          >
            Select City
          </label>
          <select
            id="cityName"
            value={cityName}
            onChange={(e) => {
              setCityName(e.target.value);
              validateCityName(e.target.value);
            }}
            className={`w-full px-3 py-2 border ${
              cityError ? "border-red-500" : "border-gray-300"
            } rounded-md focus:outline-none focus:ring-2 ${
              cityError ? "focus:ring-red-400" : "focus:ring-blue-400"
            }`}
          >
            <option value="">Select a city</option>
            {popularCities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          {cityError && (
            <p className="text-red-500 text-sm mt-1">{cityError}</p>
          )}
        </div>

        {/* Landmark Name Field */}
        <div>
          <label
            htmlFor="landmarkName"
            className="block text-gray-700 font-medium mb-1"
          >
            Landmark Name
          </label>
          <input
            type="text"
            id="landmarkName"
            value={landmarkName}
            onChange={(e) => {
              setLandmarkName(e.target.value);
              validateLandmarkName(e.target.value);
            }}
            placeholder="Enter landmark name"
            className={`w-full px-3 py-2 border ${
              landmarkError ? "border-red-500" : "border-gray-300"
            } rounded-md focus:outline-none focus:ring-2 ${
              landmarkError ? "focus:ring-red-400" : "focus:ring-blue-400"
            }`}
          />
          {landmarkError && (
            <p className="text-red-500 text-sm mt-1">{landmarkError}</p>
          )}
        </div>

        
        {/* Submit Button */}
        <button
          type="submit"
          disabled={
            loading ||
            !!landmarkError ||
            !!cityError ||
            !landmarkName.trim() ||
            !cityName.trim()
          }
          className="w-auto bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-md"
        >
          {loading ? "Creating..." : "Create Landmark"}
        </button>
      </form>
    </div>
  );
};

export default Create;
