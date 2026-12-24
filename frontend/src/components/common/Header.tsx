"use client";

import { useState, useEffect, useRef, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X, ChevronDown, ChevronUp, Search } from "lucide-react";
import useLogout from "@/hooks/useLogout";
import { IoMdLogOut } from "react-icons/io";
import Image from "next/image";

interface NavItem {
  label: string;
  href?: string;
  isCta?: boolean;
  children?: { label: string; href: string }[];
}

const navLinks: NavItem[] = [
  {
    label: "Coworking",
    children: [
      { label: "Noida", href: "/filters?city=Noida&listing_type=coworking" },
      { label: "Delhi", href: "/filters?city=Delhi&listing_type=coworking" },
      {
        label: "Gurgaon",
        href: "/filters?city=Gurgaon&listing_type=coworking",
      },
    ],
  },
  {
    label: "Office Space",
    children: [
      { label: "Noida", href: "/filters?city=Noida&listing_type=office_space" },
      { label: "Delhi", href: "/filters?city=Delhi&listing_type=office_space" },
      {
        label: "Gurgaon",
        href: "/filters?city=Gurgaon&listing_type=office_space",
      },
    ],
  },
  { label: "About Us", href: "/about-us" },
  { label: "Blogs", href: "/blogs" },
  {
    label: "Partners",
    children: [
      { label: "Partner login", href: "/login" },
      { label: "List your space", href: "/list-your-space" },
    ],
  },
  { label: "Contact Us", href: "/contact-us", isCta: true },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [tokenGet, setTokenGet] = useState<string | null>(null);
  const [locationQuery, setLocationQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const logout = useLogout(() => setTokenGet(null));

  const handleLinkClick = () => {
    setIsOpen(false);
    setOpenDropdown(null);
  };

  const handleLocationSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = locationQuery.trim();
    setIsOpen(false);
    setOpenDropdown(null);
    if (trimmed) {
      router.push(`/filters?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/filters");
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("userTokenSkyezSumit");
    setTokenGet(token);
  }, []);

  useEffect(() => {
    if (!openDropdown) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        dropdownRef.current &&
        event.target instanceof Node &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openDropdown]);

  const getDropdownChildren = (link: NavItem) => {
    if (link.label === "Partners" && tokenGet) {
      return [
        { label: "List your space", href: "/list-your-space" },
        { label: "Dashboard", href: "/listing-dashboard" },
      ];
    }
    return link.children ?? [];
  };

  return (
    <header className="bg-white text-gray-800 border-b border-gray-200 z-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16 gap-4">
        {/* Left: Logo + Location Search */}
        <div className="flex items-center gap-5 min-w-0">
          <Link
            href="/"
            onClick={handleLinkClick}
            className="shrink-0 flex items-center"
          >
            <Image
              src="/logo-mark.svg"
              alt=""
              width={28}
              height={28}
              className="shrink-0"
              priority
            />
            <Image
              src="/logo.png"
              alt="The Coworks"
              width={130}
              height={38}
              className="cursor-pointer object-contain brightness-0"
              priority
            />
          </Link>

          <form
            onSubmit={handleLocationSearch}
            className="hidden md:flex items-center border border-gray-300 rounded-sm bg-white h-9 w-56 lg:w-72 px-3 focus-within:border-[#3eb889] transition-colors"
            style={{ display: "none" }}
          >
            <input
              type="text"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="Enter location"
              aria-label="Enter location"
              className="w-full text-sm text-gray-700 placeholder-gray-400 bg-transparent focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search location"
              className="ml-2 text-gray-500 hover:text-[#3eb889] transition-colors cursor-pointer shrink-0"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Right: Desktop Nav (lg and up) */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navLinks.map((link) =>
            link.children ? (
              <div
                key={link.label}
                ref={openDropdown === link.label ? dropdownRef : null}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown((prev) =>
                      prev === link.label ? null : link.label,
                    )
                  }
                  aria-expanded={openDropdown === link.label}
                  className="flex items-center text-xs font-semibold uppercase tracking-wider text-gray-800 hover:text-[#3eb889] transition-colors cursor-pointer"
                >
                  {link.label}
                  {openDropdown === link.label ? (
                    <ChevronUp className="ml-1 h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="ml-1 h-3.5 w-3.5" />
                  )}
                </button>
                {openDropdown === link.label && (
                  <div className="absolute left-0 top-full bg-white text-gray-800 border border-gray-200 rounded-sm shadow-lg mt-3 w-44 z-20 py-1">
                    {getDropdownChildren(link).map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        onClick={handleLinkClick}
                        className="block px-4 py-2 text-sm hover:bg-gray-50 hover:text-[#3eb889] transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                    {link.label === "Partners" && tokenGet && (
                      <button
                        type="button"
                        onClick={() => {
                          handleLinkClick();
                          logout();
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        Logout
                        <IoMdLogOut className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href!}
                onClick={handleLinkClick}
                className={
                  link.isCta
                    ? "bg-[#3eb889] hover:bg-[#34a077] text-white px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
                    : "text-xs font-semibold uppercase tracking-wider text-gray-800 hover:text-[#3eb889] transition-colors whitespace-nowrap"
                }
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        {/* Mobile/Tablet Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="lg:hidden text-gray-800 focus:outline-none cursor-pointer"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile/Tablet Sidebar */}
      <div
        className={`fixed inset-0 bg-white text-gray-900 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:hidden z-50 overflow-y-auto`}
      >
        {/* Sidebar Header */}
        <div className="flex justify-between items-center px-4 h-16 border-b border-gray-200">
          <Link
            href="/"
            onClick={handleLinkClick}
            className="flex items-center gap-2"
          >
            <Image
              src="/logo-mark.svg"
              alt=""
              width={26}
              height={26}
              className="shrink-0"
            />
            <Image
              src="/logo.png"
              alt="The Coworks"
              width={120}
              height={36}
              className="cursor-pointer object-contain brightness-0"
            />
          </Link>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            className="text-gray-800 cursor-pointer"
          >
            <X size={26} />
          </button>
        </div>

        {/* Mobile Location Search */}
        <div className="px-6 pt-5 pb-2">
          <form
            onSubmit={handleLocationSearch}
            className="flex items-center border border-gray-300 rounded-sm bg-white h-10 px-3 focus-within:border-[#3eb889]"
          >
            <input
              type="text"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="Enter location"
              aria-label="Enter location"
              className="w-full text-sm text-gray-700 placeholder-gray-400 bg-transparent focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search location"
              className="ml-2 text-gray-500 hover:text-[#3eb889] cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Sidebar Links */}
        <div className="px-6 py-4 space-y-3">
          {navLinks.map((link) =>
            link.children ? (
              <details
                key={link.label}
                className="group border-b border-gray-100 pb-2"
              >
                <summary className="cursor-pointer py-2 flex items-center justify-between text-sm font-semibold uppercase tracking-wider text-gray-800">
                  {link.label}
                  <ChevronDown className="ml-1 h-4 w-4" />
                </summary>
                <div className="ml-4 mt-1 space-y-1">
                  {getDropdownChildren(link).map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      onClick={handleLinkClick}
                      className="block py-1.5 text-sm text-gray-600 hover:text-[#3eb889]"
                    >
                      {child.label}
                    </Link>
                  ))}
                  {link.label === "Partners" && tokenGet && (
                    <button
                      type="button"
                      onClick={() => {
                        handleLinkClick();
                        logout();
                      }}
                      className="flex items-center gap-1.5 py-1.5 text-sm text-red-600 cursor-pointer"
                    >
                      Logout
                      <IoMdLogOut className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </details>
            ) : (
              <Link
                key={link.label}
                href={link.href!}
                onClick={handleLinkClick}
                className={
                  link.isCta
                    ? "block text-center mt-4 bg-[#3eb889] hover:bg-[#34a077] text-white py-2.5 px-4 rounded-sm text-sm font-semibold uppercase tracking-wider transition-colors"
                    : "block py-2 border-b border-gray-100 text-sm font-semibold uppercase tracking-wider text-gray-800 hover:text-[#3eb889]"
                }
              >
                {link.label}
              </Link>
            ),
          )}
        </div>
      </div>
    </header>
  );
}
