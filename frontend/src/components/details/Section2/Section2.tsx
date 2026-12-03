"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { ImLocation2 } from "react-icons/im";
import * as MdIcons from "react-icons/md";
import { MdLocationCity, MdOutlineHomeWork } from "react-icons/md";
import { FaKey, FaRulerCombined, FaRegCalendarCheck } from "react-icons/fa";
import { BsFillHouseGearFill } from "react-icons/bs";
import { TbLayoutSidebarLeftExpandFilled } from "react-icons/tb";
const url = process.env.NEXT_PUBLIC_BASE_URL;
import { FaChartArea } from "react-icons/fa";
import { CiSquareAlert } from "react-icons/ci";
import { LuLampFloor } from "react-icons/lu";
import { TbFaceId } from "react-icons/tb";
import { GiLift } from "react-icons/gi";
import { GiFloorHatch } from "react-icons/gi";
import { FaHandsWash } from "react-icons/fa";

const Section2 = ({ data }: { data: any }) => {
  const allAmenities = [
    { name: "Swimming Pool", icon: "MdPool" },
    { name: "Gymnasium", icon: "MdFitnessCenter" },
    { name: "Club House", icon: "MdHouse" },
    { name: "Children's Play Area", icon: "MdToys" },
    { name: "24x7 Security", icon: "MdSecurity" },
    { name: "Power Backup", icon: "MdPower" },
    { name: "Intercom", icon: "MdCall" },
    { name: "Lift(s)", icon: "MdElevator" },
    { name: "Fire Safety", icon: "MdLocalFireDepartment" },
    { name: "Car Parking", icon: "MdLocalParking" },
    { name: "Garden", icon: "MdNature" },
    { name: "Indoor Games", icon: "MdSportsEsports" },
    { name: "Badminton Court", icon: "MdSportsTennis" },
    { name: "Tennis Court", icon: "MdSportsTennis" },
    { name: "Jogging Track", icon: "MdDirectionsRun" },
    { name: "CCTV Surveillance", icon: "MdVideocam" },
    { name: "Rain Water Harvesting", icon: "MdWater" },
    { name: "Wi-Fi Connectivity", icon: "MdWifi" },
    { name: "Shopping Centre", icon: "MdShoppingCart" },
    { name: "Community Hall", icon: "MdMeetingRoom" },
    { name: "Pet Area", icon: "MdPets" },
    { name: "Amphitheatre", icon: "MdTheaters" },
    { name: "Skating Rink", icon: "MdIceSkating" },
    { name: "Yoga Lawn", icon: "MdSelfImprovement" },
    { name: "Mini Theater", icon: "MdMovie" },
    { name: "Multipurpose Court", icon: "MdSportsBasketball" },
    { name: "Spa & Sauna", icon: "MdSpa" },
    { name: "BBQ Area", icon: "MdOutdoorGrill" },
    { name: "Lounge", icon: "MdWeekend" },
    { name: "Medical Facility", icon: "MdLocalHospital" },
    { name: "Library", icon: "MdMenuBook" },
    { name: "Music Room", icon: "MdMusicNote" },
    { name: "Senior Citizen Sitout", icon: "MdElderly" },
    { name: "Housekeeping", icon: "MdCleaningServices" },
    { name: "ATM", icon: "MdAtm" },
    { name: "Recycling Zone", icon: "MdRecycling" },
    { name: "Storm Water Drains", icon: "MdStorm" },
    { name: "EV Charging Station", icon: "MdElectricCar" },
    { name: "Water Softener Plant", icon: "MdWaterDrop" },
    { name: "RO System", icon: "MdOpacity" },
    { name: "Gas Pipeline", icon: "MdGasMeter" },
    { name: "Smart Door Lock", icon: "MdLock" },
    { name: "Guest Rooms", icon: "MdHotel" },
  ];

  const filteredAmenities = Array.isArray(data?.amenities)
    ? allAmenities.filter((item) =>
        (data.amenities.flat() as string[]).includes(item.name),
      )
    : [];

  const formatPrice = (value: string | number) => {
    const price = Number(value);
    if (price >= 10000000)
      return (price / 10000000).toFixed(2).replace(/\.00$/, "") + " Cr";
    if (price >= 100000)
      return (price / 100000).toFixed(2).replace(/\.00$/, "") + " L";
    return price.toLocaleString();
  };

  const [formData, setFormData] = useState({
    p_id: "",
    name: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (data?._id) {
      setFormData((prev) => ({ ...prev, p_id: data._id }));
    }
  }, [data]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(`${url}/lead-create`, formData);
      if (res.data.success) {
        setMessage("Your message has been submitted successfully!");
        setFormData({
          p_id: data._id,
          name: "",
          email: "",
          phone: "",
        });
      } else {
        setMessage("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setMessage("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="py-4 px-4 relative flex flex-col md:flex-row gap-6">
      {/* Left Side */}
      <div className="w-full md:w-2/3">
        {/* Title */}
        <h2 className="text-2xl text-gray-600 font-semibold mb-1">
          {data?.title || "Spring House Janakpuri"}
        </h2>
        <p className="text-gray-600 flex text-sm items-center">
          {data?.landmark}, {data?.city}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              data?.full_address,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 text-black hover:underline flex items-center"
          >
            <ImLocation2 className="text-black mr-1" />
            View on Map
          </a>
        </p>

        <p className="text-md font-bold text-gray-600 mt-1">₹ {data?.rent}</p>

        {/* About */}
        <div className="mt-6 border-t border-gray-200 text-gray-600 pt-4">
          <h3 className="text-lg font-semibold mb-2">About this property</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            {data?.description || ""}
          </p>
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-4">Property Plans</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-3 p-4 border border-gray-200 rounded-md">
                <MdOutlineHomeWork className="text-xl text-gray-600 mt-1" />
                <div>
                  <div className="text-gray-500">Space Type</div>
                  <div className="font-medium">{data?.space_type}</div>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 border border-gray-200 rounded-md">
                <BsFillHouseGearFill className="text-xl text-gray-600 mt-1" />
                <div>
                  <div className="text-gray-500">Building Name</div>
                  <div className="font-medium">{data?.building_name}</div>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 border border-gray-200 rounded-md">
                <FaRegCalendarCheck className="text-xl text-gray-600 mt-1" />
                <div>
                  <div className="text-gray-500">Property Type</div>
                  <div className="font-medium">{data?.tag_name}</div>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 border border-gray-200 rounded-md">
                <FaKey className="text-xl text-gray-600 mt-1" />
                <div>
                  <div className="text-gray-500">Sale Category</div>
                  <div className="font-medium">{data?.category_name}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="border-t border-gray-200 mt-6">
          <h2 className="text-lg font-semibold text-gray-600 mb-6 mt-6">
            Property Specification
          </h2>

          <div className="flex flex-col md:flex-row gap-6">
            {/* Left Column */}
            <div className="space-y-6 md:w-1/2">
              <div className="flex items-start gap-4">
                <div className="text-gray-600 text-xl">
                  <FaChartArea />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Super Area</div>
                  <div className="text-base font-medium text-gray-600">
                    {data?.super_area}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="text-gray-600 text-xl">
                  <CiSquareAlert />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Carpet Area</div>
                  <div className="text-base font-medium text-gray-600">
                    {data?.carpet_area}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="text-gray-600 text-xl">
                  <LuLampFloor />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Total Floors</div>
                  <div className="text-base font-medium text-gray-600">
                    {data?.total_floors}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-gray-600 text-xl">
                  <GiFloorHatch />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Floor Number</div>
                  <div className="text-base font-medium text-gray-600">
                    {data?.floor_no}
                  </div>
                </div>
              </div>

              {data?.listing_type === "coworking" && (
                <>
                  <div className="flex items-start gap-4">
                    <div className="text-gray-600 text-xl">🧱</div>
                    <div>
                      <div className="text-sm text-gray-500">Desk Type</div>
                      <div className="text-base font-medium text-gray-600">
                        {data?.desk_type}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="text-gray-600 text-xl">💺</div>
                    <div>
                      <div className="text-sm text-gray-500">
                        Seats Available
                      </div>
                      <div className="text-base font-medium text-gray-600">
                        {data?.seats_available}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="text-gray-600 text-xl">🚗</div>
                    <div>
                      <div className="text-sm text-gray-500">
                        meeting_room_access
                      </div>
                      <div className="text-base font-medium text-gray-600">
                        {data?.meeting_room_access}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {data?.listing_type === "managed_office" && (
                <>
                  {/* Replace with commercial-specific elements */}
                  <div className="flex items-start gap-4">
                    <div className="text-gray-600 text-xl">🏢</div>
                    <div>
                      <div className="text-sm text-gray-500">
                        Furnished Type
                      </div>
                      <div className="text-base font-medium text-gray-600">
                        {data?.fully_furnished}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="text-gray-600 text-xl">🙂</div>
                    <div>
                      <div className="text-sm text-gray-500">
                        Support Available
                      </div>
                      <div className="text-base font-medium text-gray-600">
                        {data?.it_support_available}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="text-gray-600 text-xl">🧱</div>
                    <div>
                      <div className="text-sm text-gray-500">
                        Manager Services Included
                      </div>
                      <div className="text-base font-medium text-gray-600">
                        {data?.manager_services_included}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Vertical Border */}
            <div className="hidden md:block w-px bg-gray-300 mx-4" />

            {/* Right Column */}
            <div className="space-y-6 md:w-1/2">
              <div className="flex items-start gap-4">
                <div className="text-gray-600 text-xl">
                  <FaHandsWash />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Washroom</div>
                  <div className="text-base font-medium text-gray-600">
                    {data?.washroom}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-gray-600 text-xl">
                  <TbFaceId />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Facing</div>
                  <div className="text-base font-medium text-gray-600">
                    {data?.facing}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="text-gray-600 text-xl">
                  <GiLift />
                </div>
                <div>
                  <div className="text-sm text-gray-500">No Of Lifts</div>
                  <div className="text-base font-medium text-gray-600">
                    {data?.no_of_lifts}
                  </div>
                </div>
              </div>

              {data?.listing_type === "coworking" && (
                <>
                  <div className="flex items-start gap-4">
                    <div className="text-gray-600 text-xl">💰</div>
                    <div>
                      <div className="text-sm text-gray-500">
                        Pricing Per Seat
                      </div>
                      <div className="text-base font-medium text-gray-600">
                        ₹ {data?.pricing_per_seat}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="text-gray-600 text-xl">🚗</div>
                    <div>
                      <div className="text-sm text-gray-500">
                        Minimum Booking Duration
                      </div>
                      <div className="text-base font-medium text-gray-600">
                        {data?.minimum_booking_duration}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="text-gray-600 text-xl">🚗</div>
                    <div>
                      <div className="text-sm text-gray-500">
                        Shared Or private
                      </div>
                      <div className="text-base font-medium text-gray-600">
                        {data?.shared_or_private}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="text-gray-600 text-xl">🏢</div>
                    <div>
                      <div className="text-sm text-gray-500">Pantry Acess</div>
                      <div className="text-base font-medium text-gray-600">
                        {data?.pantry_access}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {data?.listing_type === "managed_office" && (
                <>
                  <div className="flex items-start gap-4">
                    <div className="text-gray-600 text-xl">📏</div>
                    <div>
                      <div className="text-sm text-gray-500">
                        Custom Branding Allowed
                      </div>
                      <div className="text-base font-medium text-gray-600">
                        {data?.custom_branding_allowed}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="text-gray-600 text-xl">📐</div>
                    <div>
                      <div className="text-sm text-gray-500">
                        Lease Duration Flexibility
                      </div>
                      <div className="text-base font-medium text-gray-600">
                        {data?.lease_duration_flexibility}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="text-gray-600 text-xl">📦</div>
                    <div>
                      <div className="text-sm text-gray-500">
                        On Site Admin Staff
                      </div>
                      <div className="text-base font-medium text-gray-600">
                        {data?.on_site_admin_staff}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="text-gray-600 text-xl">📦</div>
                    <div>
                      <div className="text-sm text-gray-500">
                        It Infrastructure Included
                      </div>
                      <div className="text-base font-medium text-gray-600">
                        {data?.it_infrastructure_included}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div className="mt-6 border-t border-gray-200">
          <h3 className="text-lg font-semibold mb-2 mt-6 text-gray-600">
            Amenities
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-sm text-gray-800">
            {filteredAmenities.map((item, idx) => {
              const Icon = MdIcons[item.icon as keyof typeof MdIcons];

              // Icon color classes to cycle through
              const iconColors = [
                "text-blue-600",
                "text-green-600",
                "text-purple-600",
                "text-pink-600",
                "text-yellow-600",
                "text-red-600",
                "text-teal-600",
              ];
              const iconColorClass = iconColors[idx % iconColors.length];

              return (
                <div key={idx} className="flex items-center gap-2">
                  <span className={`text-lg ${iconColorClass}`}>
                    {Icon && <Icon />}
                  </span>
                  <span>{item.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-6 border-t border-gray-200">
          <h3 className="text-lg font-semibold mb-1 mt-6 text-gray-600">
            You’ll work here
          </h3>
          <p className="text-gray-600 text-sm mb-2">
            {data?.landmark} {data?.city}
          </p>
          <div className="h-64 w-full rounded-md overflow-hidden shadow">
            <iframe
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                data?.full_address || `${data?.city}`,
              )}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Right Side – Fixed Form */}
      <div className="w-full sm:w-3/4 md:w-1/2 lg:w-1/3 md:sticky md:top-20 self-start mt-6 md:mt-0">
        <div className="border border-gray-200 p-5 rounded-lg shadow-sm bg-white">
          <h3 className="text-lg font-bold mb-2 text-gray-600">
            Yes, I’m Interested!
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Know more about this {data?.listing_type} property
          </p>
          <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
            <input
              type="text"
              name="name"
              placeholder="Name*"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-3 text-black border border-gray-300 rounded-md text-sm"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email*"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-3 border text-black border-gray-300 rounded-md text-sm"
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Mobile*"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-3 py-3 border text-black border-gray-300 rounded-md text-sm"
              required
            />
            {message && (
              <p
                className={`text-sm ${
                  message.includes("successfully")
                    ? "text-green-600"
                    : "text-red-500"
                }`}
              >
                {message}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gray-800 text-white py-3 rounded-md text-sm font-semibold cursor-pointer"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </form>

          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg text-center">
            <p className="text-sm font-bold text-amber-800 leading-snug">
              Your Next Office Comes with upto ₹50,000 in Rewards.
            </p>
            <p className="text-sm text-amber-700 mt-1">
              Contact Mr. Sumit →{" "}
              <a href="tel:9911232669" className="font-semibold underline">
                9911232669
              </a>
            </p>
            <p className="text-xs text-amber-600 mt-1 font-medium">
              Enquire Now. Book Fast. Win Big.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section2;
