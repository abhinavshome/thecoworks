"use client";

import React, { useEffect, useState, ChangeEvent, FormEvent } from "react";
import axios from "axios";
import { useRouter, useParams } from "next/navigation";
import Select from "react-select";

const apiUrl = process.env.NEXT_PUBLIC_BASE_URL;

import { amenitiesOptions as amenityStrings } from "../create/constant/amenitiesOptions";

/* ---------------- AMENITIES FORMAT ---------------- */

const formattedAmenities = amenityStrings.map((label) => ({
  label,
  value: label.toLowerCase().replace(/\s+/g, "_"),
}));

/* ---------------- TYPES ---------------- */

interface FormState {
  user_id: string;
  title: string;
  city: string;
  landmark: string;
  full_address: string;
  category_name: string[];
  tag_name: string;
  listing_type: string;
  space_type: string;
  building_name: string;
  super_area: string;
  carpet_area: string;
  total_floors: string;
  floor_no: string;
  units_on_floor: string;
  washroom: string;
  facing: string;
  no_of_lifts: string;
  rent: string;

  desk_type: string;
  seats_available: string;
  meeting_room_access: string;
  pantry_access: string;
  pricing_per_seat: string;
  minimum_booking_duration: string;
  shared_or_private: string;

  fully_furnished: string;
  it_support_available: string;
  manager_services_included: string;
  custom_branding_allowed: string;
  lease_duration_flexibility: string;
  on_site_admin_staff: string;
  it_infrastructure_included: string;

  description: string;
  amenities: string[];
  meta_title: string;
  meta_keywords: string[];
  meta_description: string;
  images: File[];
}

type OptionType = { label: string; value: string };

/* ===================================================== */

const MediaListingForm = () => {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string | undefined;

  /* ---------------- STATE ---------------- */

  const [form, setForm] = useState<FormState>({
    user_id: "",
    title: "",
    city: "",
    landmark: "",
    full_address: "",
    category_name: [],
    tag_name: "",
    listing_type: "",
    space_type: "",
    building_name: "",
    super_area: "",
    carpet_area: "",
    total_floors: "",
    floor_no: "",
    units_on_floor: "",
    washroom: "",
    facing: "",
    no_of_lifts: "",
    rent: "",

    desk_type: "",
    seats_available: "",
    meeting_room_access: "",
    pantry_access: "",
    pricing_per_seat: "",
    minimum_booking_duration: "",
    shared_or_private: "",

    fully_furnished: "",
    it_support_available: "",
    manager_services_included: "",
    custom_branding_allowed: "",
    lease_duration_flexibility: "",
    on_site_admin_staff: "",
    it_infrastructure_included: "",

    description: "",
    amenities: [],
    meta_title: "",
    meta_keywords: [""],
    meta_description: "",
    images: [],
  });

  const [users, setUsers] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [landmarks, setLandmarks] = useState<any[]>([]);
  const [tags, setTags] = useState<{ _id: string; tag_name: string }[]>([]);
  const [filteredLandmarks, setFilteredLandmarks] = useState<string[]>([]);

  const [selectedAmenities, setSelectedAmenities] = useState<OptionType[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  /* ---------------- FETCH DROPDOWNS ---------------- */

  useEffect(() => {
    const fetchDropdownData = async () => {
      const [userRes, categoryRes, landmarkRes, tagRes] = await Promise.all([
        axios.get(`${apiUrl}/user-get`),
        axios.get(`${apiUrl}/category-get`),
        axios.get(`${apiUrl}/landmark-get`),
        axios.get(`${apiUrl}/tag-get`),
      ]);

      setUsers(userRes.data.data || []);
      setTags(tagRes.data.data || []);

      setCategories(categoryRes.data.data || []);
      setLandmarks(landmarkRes.data.data || []);
    };

    fetchDropdownData();
  }, []);

  /* ---------------- FILTER LANDMARK BY CITY ---------------- */

  useEffect(() => {
    if (!form.city) {
      setFilteredLandmarks([]);
      return;
    }

    const filtered = landmarks
      .filter((l: any) => l.city.toLowerCase() === form.city.toLowerCase())
      .map((l: any) => l.landmark);

    setFilteredLandmarks(filtered);
  }, [form.city, landmarks]);

  /* ---------------- FETCH LISTING FOR UPDATE ---------------- */

  useEffect(() => {
    if (!id) return;

    const fetchListing = async () => {
      const res = await axios.get(`${apiUrl}/listing/${id}`);
      const data = res.data.data;

      setForm((prev) => ({
        ...prev,
        ...data,
        city: data.city || "",
        landmark: data.landmark || "",
        category_name: data.category_name || [],

        meta_keywords: data.meta_keywords || [],
        amenities: data.amenities?.[0] || [],
        images: [],
      }));

      setExistingImages(data.images?.[0] || []);

      if (data.amenities?.[0]) {
        setSelectedAmenities(
          data.amenities[0].map((item: string) => ({
            label: item,
            value: item.toLowerCase().replace(/\s+/g, "_"),
          })),
        );
      }
    };

    fetchListing();
  }, [id]);

  /* ---------------- HANDLE CHANGE ---------------- */

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    if (name === "city") {
      setForm((prev) => ({
        ...prev,
        city: value,
        landmark: "",
      }));

      setErrors((prev) => ({
        ...prev,
        city: validateField("city", value),
      }));

      return;
    }

    if (name === "images") {
      const files = (e.target as HTMLInputElement).files;
      setForm((prev) => ({
        ...prev,
        images: Array.from(files || []),
      }));
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    const errorMsg = validateField(name as keyof FormState, value);

    setErrors((prev) => ({
      ...prev,
      [name]: errorMsg,
    }));
  };
  const validateField = (
    name: keyof FormState,
    value: any,
  ): string | undefined => {
    switch (name) {
      case "title":
        if (!value || value.trim().length < 3)
          return "Title must be at least 3 characters.";
        break;

      case "user_id":
        if (!value) return "User is required.";
        break;

      case "city":
        if (!value) return "City is required.";
        break;

      case "landmark":
        if (!value) return "Landmark is required.";
        break;

      case "category_name":
        if (!value || value.length === 0)
          return "Select at least one category.";
        break;

      case "rent":
        if (value && isNaN(Number(value))) return "Rent must be a number.";
        break;
    }

    return undefined;
  };

  /* ---------------- SUBMIT ---------------- */

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const newErrors: Partial<Record<keyof FormState, string>> = {};

    (Object.keys(form) as (keyof FormState)[]).forEach((key) => {
      const error = validateField(key, form[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      alert("Please fix validation errors");
      return;
    }

    const formData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      if (key === "images") {
        (value as File[]).forEach((file) => formData.append("images", file));
      } else if (
        key === "category_name" ||
        key === "amenities" ||
        key === "meta_keywords"
      ) {
        (value as string[]).forEach((v) => formData.append(key, v));
      } else {
        formData.append(key, value as string);
      }
    });
    console.log("formdata ", formData);
    existingImages.forEach((img) => formData.append("existing_images", img));

    try {
      setLoading(true);
      await axios.put(`${apiUrl}/listing-update/${id}`, formData);
      alert("Listing Updated Successfully");
      router.push("/manage-listing");
    } catch (err) {
      console.error(err);
      alert("Update failed");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 bg-white p-6 rounded shadow-md"
    >
      <div>
        <label className="block mb-1 font-medium">Users</label>
        <select
          name="user_id"
          value={form.user_id}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
        >
          <option value="">Select Users</option>
          {users.map((user) => (
            <option key={user._id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>
        {/* {errors.category_name && (
          <p className="text-sm text-red-500">{errors.category_name}</p>
        )} */}
      </div>
      <div>
        <label className="block mb-1 font-medium">Title</label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
          placeholder="Enter media title"
        />
        {errors.title && <p className="text-sm text-red-500">{errors.title}</p>}
      </div>

      <div>
        <label className="block mb-1 font-medium">City</label>
        <select
          name="city"
          value={form.city}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
        >
          <option value="">Select City</option>

          {[
            ...new Map(
              landmarks.map((item: any) => [item.city, item]),
            ).values(),
          ].map((item: any, index: number) => (
            <option key={`${item.city}-${index}`} value={item.city}>
              {item.city}
            </option>
          ))}
        </select>
        {errors.city && <p className="text-sm text-red-500">{errors.city}</p>}
      </div>

      <div>
        <label className="block mb-1 font-medium">Landmark</label>
        <select
          name="landmark"
          value={form.landmark}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
        >
          <option value="">Select Landmark</option>
          {filteredLandmarks.map((lm) => (
            <option key={lm} value={lm}>
              {lm}
            </option>
          ))}
        </select>
        {errors.landmark && (
          <p className="text-sm text-red-500">{errors.landmark}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium">Category</label>
        <Select
          isMulti
          options={categories.map((cat) => ({
            label: cat.category_name,
            value: cat.category_name,
          }))}
          value={form.category_name.map((cat) => ({
            label: cat,
            value: cat,
          }))}
          onChange={(selected) => {
            const values = (selected as any[]).map((opt) => opt.value);
            setForm((prev) => ({
              ...prev,
              category_name: values,
            }));
          }}
          placeholder="Select Categories"
        />
        {errors.category_name && (
          <p className="text-sm text-red-500">{errors.category_name}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium">Tag</label>
        <select
          name="tag_name"
          value={form.tag_name}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
        >
          <option value="">Select Tag</option>
          {tags.map((tag) => (
            <option key={tag._id} value={tag.tag_name}>
              {tag.tag_name}
            </option>
          ))}
        </select>
        {errors.tag_name && (
          <p className="text-sm text-red-500">{errors.tag_name}</p>
        )}
      </div>

      {/*  */}
      <div>
        <label className="block mb-1 font-medium">Listing Type</label>
        <select
          name="listing_type"
          value={form.listing_type}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
        >
          <option value="">Select Listing Type</option>
          <option value="office_space">Office Space</option>
          <option value="coworking">Coworking</option>
          <option value="managed_office">Managed Office</option>
        </select>
      </div>

      {/* {form.listing_type === "office_space" && (
        <> */}
      <div className="mt-4">
        <label className="block mb-1 font-medium">Space Type</label>
        <select
          name="space_type"
          value={form.space_type}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
        >
          <option value="">Select Space Type</option>
          <option value="ready_to_move">Ready to Move</option>
          <option value="bare_shell">Bare Shell</option>
        </select>
      </div>

      <div>
        <label className="block mb-1 font-medium mt-4">Building Name</label>
        <input
          type="text"
          name="building_name"
          value={form.building_name}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
          placeholder="Enter full address"
        />
        {errors.building_name && (
          <p className="text-sm text-red-500">{errors.building_name}</p>
        )}
      </div>
      <div>
        <label className="block mb-1 font-medium mt-4">Super Area</label>
        <input
          type="text"
          name="super_area"
          value={form.super_area}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
          placeholder="Enter Super Area"
        />
        {errors.super_area && (
          <p className="text-sm text-red-500">{errors.super_area}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium mt-4">Carpet Area</label>
        <input
          type="text"
          name="carpet_area"
          value={form.carpet_area}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
          placeholder="Enter Carpet Area"
        />
        {errors.carpet_area && (
          <p className="text-sm text-red-500">{errors.carpet_area}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium mt-4">Total Floor</label>
        <input
          type="text"
          name="total_floors"
          value={form.total_floors}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
          placeholder="Enter Total Floor"
        />
        {errors.total_floors && (
          <p className="text-sm text-red-500">{errors.total_floors}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium mt-4">Floor No</label>
        <input
          type="text"
          name="floor_no"
          value={form.floor_no}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
          placeholder="Enter Floor No"
        />
        {errors.floor_no && (
          <p className="text-sm text-red-500">{errors.floor_no}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium mt-4">Unit On Floor</label>
        <input
          type="text"
          name="units_on_floor"
          value={form.units_on_floor}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
          placeholder="Enter Unit On Floor"
        />
        {errors.units_on_floor && (
          <p className="text-sm text-red-500">{errors.units_on_floor}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium mt-4">Washroom</label>
        <input
          type="text"
          name="washroom"
          value={form.washroom}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
          placeholder="Enter Washroom"
        />
        {errors.washroom && (
          <p className="text-sm text-red-500">{errors.washroom}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium mt-4">Facing</label>
        <input
          type="text"
          name="facing"
          value={form.facing}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
          placeholder="Enter Facing"
        />
        {errors.facing && (
          <p className="text-sm text-red-500">{errors.facing}</p>
        )}
      </div>

      <div>
        <label className="block mb-1 font-medium mt-4">No of Lifts</label>
        <input
          type="text"
          name="no_of_lifts"
          value={form.no_of_lifts}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
          placeholder="Enter No Of Lifts"
        />
        {errors.no_of_lifts && (
          <p className="text-sm text-red-500">{errors.no_of_lifts}</p>
        )}
      </div>
      <div>
        <label className="block mb-1 font-medium mt-4">Rent</label>
        <input
          type="text"
          name="rent"
          value={form.rent}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
          placeholder="Enter Rent"
        />
        {errors.rent && <p className="text-sm text-red-500">{errors.rent}</p>}
      </div>
      {/* </>
      )} */}

      {form.listing_type === "coworking" && (
        <>
          <div className="mt-4">
            <label className="block mb-1 font-medium">Desk Type</label>
            <select
              name="desk_type"
              value={form.desk_type}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-md"
            >
              <option value="">Select Desk Type</option>
              <option value="fixed">Fixed</option>
              <option value="flexible">Flexible</option>
              <option value="private">Private</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 font-medium mt-4">
              Seat Available
            </label>
            <input
              type="text"
              name="seats_available"
              value={form.seats_available}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-md"
              placeholder="Enter Seat Available"
            />
            {errors.seats_available && (
              <p className="text-sm text-red-500">{errors.seats_available}</p>
            )}
          </div>

          <div className="mt-4">
            <label className="block mb-1 font-medium">
              Meeting Room Access
            </label>
            <select
              name="meeting_room_access"
              value={form.meeting_room_access}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-md"
            >
              <option value="">Meeting Room Access</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>

          <div className="mt-4">
            <label className="block mb-1 font-medium">Pantry Access</label>
            <select
              name="pantry_access"
              value={form.pantry_access}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-md"
            >
              <option value="">Pantry Access</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 font-medium mt-4">
              Pricing Per Seat
            </label>
            <input
              type="text"
              name="pricing_per_seat"
              value={form.pricing_per_seat}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-md"
              placeholder="Enter Pricing Per Seat"
            />
            {errors.pricing_per_seat && (
              <p className="text-sm text-red-500">{errors.pricing_per_seat}</p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium mt-4">
              Minimum Booking Duration
            </label>
            <input
              type="text"
              name="minimum_booking_duration"
              value={form.minimum_booking_duration}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-md"
              placeholder="Enter Minimum Booking Duration"
            />
            {errors.minimum_booking_duration && (
              <p className="text-sm text-red-500">
                {errors.minimum_booking_duration}
              </p>
            )}
          </div>

          <div className="mt-4">
            <label className="block mb-1 font-medium">Shared Or Private</label>
            <select
              name="shared_or_private"
              value={form.shared_or_private}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-md"
            >
              <option value="">Shared Or Private</option>
              <option value="shared">Shared</option>
              <option value="private">Private</option>
            </select>
          </div>
        </>
      )}

      {form.listing_type === "managed_office" && (
        <>
          <div className="mt-4">
            <label className="block mb-1 font-medium">Furnished Type</label>
            <select
              name="fully_furnished"
              value={form.fully_furnished}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-md"
            >
              <option value="">Select Furnished Type</option>
              <option value="Fully Furnished">Fully Furnished</option>
              <option value="Semi Furnished">Semi Furnished</option>
              <option value="Un Furnished">Un Furnished</option>
            </select>
          </div>

          <div className="mt-4">
            <label className="block mb-1 font-medium">
              It Support Available
            </label>
            <select
              name="it_support_available"
              value={form.it_support_available}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-md"
            >
              <option value="">Select It Support</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>

          <div className="mt-4">
            <label className="block mb-1 font-medium">
              Manager Services Included
            </label>
            <select
              name="manager_services_included"
              value={form.manager_services_included}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-md"
            >
              <option value="">Select Manager Services</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>

          <div className="mt-4">
            <label className="block mb-1 font-medium">
              Custom Branding Allowed
            </label>
            <select
              name="custom_branding_allowed"
              value={form.custom_branding_allowed}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-md"
            >
              <option value="">Select Custom Branding</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
          <div>
            <label className="block mb-1 font-medium mt-4">
              Lease Duration Flexibility
            </label>
            <input
              type="text"
              name="lease_duration_flexibility"
              value={form.lease_duration_flexibility}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-md"
              placeholder="Enter Lease Duration Flexibility"
            />
            {errors.lease_duration_flexibility && (
              <p className="text-sm text-red-500">
                {errors.lease_duration_flexibility}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium mt-4">
              On Site Admin Staff
            </label>
            <input
              type="text"
              name="on_site_admin_staff"
              value={form.on_site_admin_staff}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-md"
              placeholder="Enter On Site Admin Staff"
            />
            {errors.on_site_admin_staff && (
              <p className="text-sm text-red-500">
                {errors.on_site_admin_staff}
              </p>
            )}
          </div>

          <div className="mt-4">
            <label className="block mb-1 font-medium">
              It Infrastructure Included
            </label>
            <select
              name="it_infrastructure_included"
              value={form.it_infrastructure_included}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-md"
            >
              <option value="">Select It Infrastructure</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
        </>
      )}

      <div>
        <label className="block mb-1 font-medium mt-4">Full Address</label>
        <input
          type="text"
          name="full_address"
          value={form.full_address}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
          placeholder="Enter full address"
        />
        {errors.full_address && (
          <p className="text-sm text-red-500">{errors.full_address}</p>
        )}
      </div>

      <div className="lg:col-span-3">
        <label className="block mb-1 font-medium">Short Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
          placeholder="Enter Short Description"
          rows={4} // You can adjust the number of visible lines
        ></textarea>
        {errors.description && (
          <p className="text-sm text-red-500">{errors.description}</p>
        )}
      </div>

      <div>
        <label>Amenities</label>
        <Select
          isMulti
          options={formattedAmenities}
          value={selectedAmenities}
          onChange={(selected) => {
            const values = (selected as OptionType[]).map((opt) => opt.label);
            setSelectedAmenities(selected as OptionType[]);
            setForm((prev) => ({
              ...prev,
              amenities: values,
            }));
          }}
        />
      </div>

      <div>
        <label className="block mb-1 font-medium mt-4">Meta Title</label>
        <input
          type="text"
          name="meta_title"
          value={form.meta_title}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
          placeholder="Enter Meta Title"
        />
        {errors.meta_title && (
          <p className="text-sm text-red-500">{errors.meta_title}</p>
        )}
      </div>
      <div className="lg:col-span-3">
        <label className="block mb-1 font-medium">Meta Description</label>
        <textarea
          name="meta_description"
          placeholder="Enter meta description"
          value={form.meta_description}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-md"
        />
      </div>

      {/* <div className="lg:col-span-3">
        <label className="block mb-1 font-medium">Meta Keywords</label>
        {form.meta_keywords.map((kw, idx) => (
          <div key={idx} className="flex gap-2 mb-2">
            <input
              type="text"
              name="meta_keywords"
              value={kw}
              onChange={(e) => handleChange(e, idx)}
              placeholder="Meta Keyword"
              className="w-full border px-3 py-2 rounded-md"
            />
            {form.meta_keywords.length > 1 && (
              <button
                type="button"
                onClick={() => handleRemoveKeyword(idx)}
                className="text-red-600"
              >
                ❌
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={handleAddKeyword}
          className="text-blue-600 text-sm"
        >
          ➕ Add Keyword
        </button>
      </div> */}

      {/* EXISTING IMAGES */}
      <div className="flex gap-3 flex-wrap">
        {existingImages.map((img, idx) => (
          <div key={idx} className="relative w-24 h-24">
            <img src={img} className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() =>
                setExistingImages(existingImages.filter((_, i) => i !== idx))
              }
              className="absolute top-0 right-0 bg-red-600 text-white text-xs px-1"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* NEW IMAGES */}
      <div>
        <input type="file" name="images" multiple onChange={handleChange} />
      </div>

      <div className="lg:col-span-3">
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          {loading ? "Updating..." : "Update Listing"}
        </button>
      </div>
    </form>
  );
};

export default MediaListingForm;
