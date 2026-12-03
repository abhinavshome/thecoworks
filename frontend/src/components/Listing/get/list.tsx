import React, { useEffect, useState } from "react";
import axios from "axios";
import { MdOutlineDelete, MdOutlineModeEditOutline } from "react-icons/md";
import Link from "next/link";
import Image from "next/image";

const url = process.env.NEXT_PUBLIC_BASE_URL;

interface Property {
  _id: string;
  title: string;
  slug: string;
  city: string;
  landmark: string;
  status: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
  images: string[][];
}

const List = () => {
  const [propertys, setPropertys] = useState<Property[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);

  const limit = 10;
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("userTokenSkyezSumit")
      : null;

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${url}/listing-get-userwise`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          page,
          limit,
          search,
        },
      });

      if (response.data.success) {
        setPropertys(response.data.data);
        setTotalPages(response.data.pagination?.totalPages || 1);
      }
    } catch (error) {
      console.error("Error fetching property:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page, search]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handlePrevPage = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  const handleNextPage = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this Property?")) return;

    try {
      await axios.delete(`${url}/listing-delete/${id}`);
      fetchData(); // Refresh the list after deletion
    } catch (error) {
      console.error("Error deleting property:", error);
    }
  };

  return (
    <div className="p-4 max-w-screen-xl mx-auto mt-8">
      <h1 className="text-center text-2xl font-semibold text-blue-950">
        Dashboard
      </h1>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 mt-4">
        {/* <Link
          href="/listing-dashboard/create"
          className="inline-flex items-center justify-center w-30 bg-blue-950 hover:bg-blue-800 text-white font-medium px-4 py-2 rounded-md text-sm"
        >
          Create
          <span className="ml-2 text-blue-900 bg-white text-xs font-semibold px-2 py-0.5 rounded-full">
            {propertys.length}
          </span>
        </Link> */}

        {/* Search */}
        <input
          type="text"
          value={search}
          onChange={handleSearchChange}
          placeholder="Search title..."
          className="w-full sm:w-64 px-3 py-2 border hidden md:block rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
        />
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <div className="col-span-full text-center py-6">Loading...</div>
        ) : propertys.length === 0 ? (
          <div className="col-span-full text-center py-6">
            No property found.
          </div>
        ) : (
          propertys.map((cat) => (
            <div
              key={cat._id}
              className="bg-white rounded-md shadow border border-gray-200 p-0 flex flex-col justify-between overflow-hidden"
            >
              <div className="relative w-full h-72">
                {/* <Image
                  src={cat.images?.[0] || "/sliderImg/slider1.png"} // ✅ first image or fallback
                  alt={cat.title}
                  fill // ✅ replaces layout="fill" in Next.js 13+
                  className="object-cover" // ✅ ensures image covers the entire container
                /> */}
                <Image
                  src={
                    cat.images?.[0]?.[0] || "/sliderImg/slider1.png" // fallback image
                  }
                  alt={cat.title}
                  layout="fill"
                  objectFit="cover"
                />
              </div>

              <div className="p-4 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-md font-semibold text-blue-950 mb-2">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    <strong>City:</strong> {cat.city} <strong>Landmark:</strong>{" "}
                    {cat.landmark}
                  </p>

                  <p className="text-sm mt-2 text-gray-600">
                    <strong>Current Status:</strong>{" "}
                    <span
                      className={`text-sm border-b ${
                        cat.status == 1
                          ? "text-green-600"
                          : cat.status == 0
                          ? "text-yellow-600"
                          : "text-red-600"
                      }`}
                    >
                      {cat.status == 1
                        ? "Live"
                        : cat.status == 0
                        ? "Under varification"
                        : "Rejected"}
                    </span>
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    Publish date:{" "}
                    {new Date(cat.createdAt).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                  {/* <p className="text-xs text-gray-500">
                    Updated:{" "}
                    {new Date(cat.updatedAt).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p> */}
                </div>

                <div className="flex justify-end items-center gap-3">
                  <Link
                    href={`/listing-dashboard/edit/${cat._id}`}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <MdOutlineModeEditOutline size={20} />
                  </Link>
                  <button
                    onClick={() => handleDelete(cat._id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <MdOutlineDelete size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-wrap justify-center mt-6 gap-2">
          <button
            onClick={handlePrevPage}
            disabled={page === 1}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded disabled:opacity-50"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-3 py-1 rounded font-medium ${
                page === i + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300 text-gray-700"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={handleNextPage}
            disabled={page === totalPages}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default List;
