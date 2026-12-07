"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ChevronUp } from "lucide-react";
import { FaRegUser } from "react-icons/fa6";
import Users from "@/components/Auth/user";
import useLogout from "@/hooks/useLogout";
import { IoMdLogOut } from "react-icons/io";
import Image from "next/image";

interface NavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

const navLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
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
  // {
  //   label: "Managed Office",
  //   children: [
  //     {
  //       label: "Noida",
  //       href: "/filters?city=Noida&listing_type=managed_office",
  //     },
  //     {
  //       label: "Delhi",
  //       href: "/filters?city=Delhi&listing_type=managed_office",
  //     },
  //     {
  //       label: "Gurgaon",
  //       href: "/filters?city=Gurgaon&listing_type=managed_office",
  //     },
  //   ],
  // },
  { label: "Blogs", href: "/blogs" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [tokenGet, setTokenGet] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const logout = useLogout(() => setTokenGet(null));
  const handleLinkClick = () => {
    setIsOpen(false); // close sidebar after click
    setOpenDropdown(null);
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

  return (
    <header className="bg-gray-950 text-white shadow-md z-50 relative">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        {/* Logo */}
        <Link href="/" onClick={handleLinkClick}>
          <Image
            src="/logo.png" // replace with your actual logo path
            alt="The Coworks"
            width={120} // adjust size as needed
            height={40}
            className="cursor-pointer object-contain"
          />
        </Link>

        {/* Desktop Nav (only lg and up) */}
        <nav className="hidden lg:flex space-x-6 items-center">
          {navLinks.map((link) =>
            link.children ? (
              <div
                key={link.label}
                ref={openDropdown === link.label ? dropdownRef : null}
                className="relative group"
              >
                <button
                  onClick={() =>
                    setOpenDropdown((prev) =>
                      prev === link.label ? null : link.label,
                    )
                  }
                  aria-expanded={openDropdown === link.label}
                  className="flex items-center cursor-pointer hover:text-blue-400"
                >
                  {link.label}
                  {openDropdown === link.label ? (
                    <ChevronUp className="ml-1 h-4 w-4" />
                  ) : (
                    <ChevronDown className="ml-1 h-4 w-4" />
                  )}
                </button>
                {openDropdown === link.label && (
                  <div className="absolute left-0 top-full bg-white text-black rounded shadow-md mt-2 w-40 z-20">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        onClick={handleLinkClick}
                        className="block px-4 py-2 hover:bg-gray-100"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href!}
                className="hover:text-blue-400"
              >
                {link.label}
              </Link>
            ),
          )}
          {/* <Link href="/signin" className="hover:text-blue-400 flex items-center">
            Sign In <span className="ml-1">🔐</span>
          </Link> */}
        </nav>

        {/* Desktop Buttons (only lg and up) */}
        <div className="hidden lg:flex gap-3">
          <Link
            href="/list-your-space"
            className=" text-white px-4 py-2 rounded-full font-semibold mt-1"
          >
            Become a Partner
          </Link>
          <Link
            href="/listing-dashboard"
            className=" text-white px-4 py-2 rounded-full font-semibold mt-1"
          >
            {tokenGet ? "Dashboard" : ""}
          </Link>
          {/* <Link
            href="/login"
            className="text-white px-4 py-2 rounded-full font-semibold"
          >
            <FaRegUser size={26} className="cursor-pointer  mt-1" />
          </Link> */}
          {tokenGet ? (
            <button
              onClick={logout}
              className="hidden sm:block  px-2 py-1 font-semibold rounded hover:bg-gray-600 transition cursor-pointer flex items-center gap-2 mt-1"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="hidden sm:block px-3 py-1 font-semibold rounded  transition cursor-pointer"
            >
              <span className="flex items-center gap-2 mt-2">Login</span>
            </Link>
          )}
        </div>

        {/* Mobile/Tablet Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white focus:outline-none"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile/Tablet Sidebar */}
      <div
        className={`fixed inset-0 bg-black text-white transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:hidden z-50`}
      >
        {/* Sidebar Header */}
        <div className="flex justify-between items-center px-4 h-16 border-b border-gray-700">
          <Link
            href="/"
            className="text-2xl font-bold"
            onClick={handleLinkClick}
          >
            The Coworks
          </Link>
          <button onClick={() => setIsOpen(false)}>
            <X size={28} />
          </button>
        </div>

        {/* Sidebar Links */}
        <div className="px-6 py-4 space-y-4">
          {navLinks.map((link) =>
            link.children ? (
              <details key={link.label} className="group">
                <summary className="cursor-pointer py-2 flex items-center justify-between">
                  {link.label}
                  <ChevronDown className="ml-1 h-4 w-4" />
                </summary>
                <div className="ml-4 space-y-1">
                  {link.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      onClick={handleLinkClick}
                      className="block py-1 text-sm"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </details>
            ) : (
              <Link
                key={link.label}
                href={link.href!}
                onClick={handleLinkClick}
                className="block py-2"
              >
                {link.label}
              </Link>
            ),
          )}
          {tokenGet ? (
            <button
              onClick={logout}
              className=" text-1xl py-1 rounded hover:bg-gray-600 transition cursor-pointer"
            >
              Logout <IoMdLogOut className="mt-[3px] ml-1" />
            </button>
          ) : (
            <Link
              href="/login"
              className="text-1xl py-1 rounded hover:bg-gray-600 transition cursor-pointer"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
