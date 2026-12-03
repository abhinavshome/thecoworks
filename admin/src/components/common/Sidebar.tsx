import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState, useEffect } from "react";
import { IoLink } from "react-icons/io5";
import {
  FaUsers,
  FaRegFileAlt,
  FaHome,
  FaChevronDown,
  FaChevronUp,
  FaBriefcase,
} from "react-icons/fa";
import { MdCategory } from "react-icons/md";
import { LiaBlogSolid } from "react-icons/lia";
import { PiTagSimpleFill } from "react-icons/pi";
import { IoIosContact } from "react-icons/io";
import { IoLocationOutline } from "react-icons/io5";

interface AdminProfile {
  role_id: number;
  permissions?: {
    blogs?: boolean;
    listing?: boolean;
  };
}

interface SidebarProps {
  isOpen: boolean;
  profile: AdminProfile | null;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, profile }) => {
  const pathname = usePathname();
  const [isJobsOpen, setIsJobsOpen] = useState(false);
  const [isMediaOpen, setIsMediaOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);

  const isSuperAdmin = profile?.role_id === 1;
  const canBlogs = isSuperAdmin || profile?.permissions?.blogs === true;
  const canListing = isSuperAdmin || profile?.permissions?.listing === true;

  useEffect(() => {
    if (pathname.startsWith("/manage-applicants") || pathname.startsWith("/manage-careers")) {
      setIsJobsOpen(true);
    } else {
      setIsJobsOpen(false);
    }
  }, [pathname]);

  useEffect(() => {
    if (pathname.startsWith("/manage-requestedusers") || pathname.startsWith("/manage-users")) {
      setIsUserOpen(true);
    } else {
      setIsUserOpen(false);
    }
  }, [pathname]);

  useEffect(() => {
    if (
      pathname.startsWith("/manage-listing") ||
      pathname.startsWith("/new-listing") ||
      pathname.startsWith("/not-approved-listing")
    ) {
      setIsMediaOpen(true);
    } else {
      setIsMediaOpen(false);
    }
  }, [pathname]);

  const navLink = (href: string, icon: React.ReactNode, label: string, matchFn?: (p: string) => boolean) => {
    const active = matchFn ? matchFn(pathname) : pathname === href;
    return (
      <Link href={href} className="block">
        <div
          className={`flex items-center justify-between px-3 py-2 rounded cursor-pointer ${
            active ? "bg-gray-700" : "hover:bg-gray-600"
          }`}
        >
          <div className="flex items-center gap-3">
            {icon}
            {isOpen && <span>{label}</span>}
          </div>
        </div>
      </Link>
    );
  };

  return (
    <aside
      className={`fixed top-0 left-0 h-screen ${
        isOpen ? "w-64" : "w-16"
      } bg-black text-white shadow z-50 pt-4 transition-all duration-300`}
    >
      <div className="flex items-center justify-center text-xl font-bold mb-2" />

      <nav className="space-y-2 px-2 text-sm">
        {/* Home — always visible */}
        {navLink("/", <FaHome className="text-lg" />, "Home")}

        {/* Super admin only */}
        {isSuperAdmin && navLink(
          "/manage-admin",
          <FaUsers className="text-lg" />,
          "Manage Role",
          (p) => p.startsWith("/manage-admin")
        )}
        {isSuperAdmin && navLink(
          "/category",
          <MdCategory className="text-lg" />,
          "Category",
          (p) => p.startsWith("/category")
        )}
        {isSuperAdmin && navLink(
          "/manage-tags",
          <PiTagSimpleFill className="text-lg" />,
          "Tags",
          (p) => p.startsWith("/manage-tags")
        )}
        {isSuperAdmin && navLink(
          "/manage-landmark",
          <IoLocationOutline className="text-lg" />,
          "Landmark",
          (p) => p.startsWith("/manage-landmark")
        )}
        {isSuperAdmin && navLink(
          "/manage-backlink",
          <IoLink className="text-lg" />,
          "BackLinks",
          (p) => p.startsWith("/manage-backlink")
        )}

        {/* Blogs — super admin OR blogs permission */}
        {canBlogs && navLink(
          "/manage-blogs",
          <LiaBlogSolid className="text-lg" />,
          "Blogs",
          (p) => p.startsWith("/manage-blogs")
        )}

        {/* Jobs — super admin only */}
        {isSuperAdmin && (
          <>
            {isOpen && <div className="text-xs uppercase text-gray-400 pt-4">Jobs</div>}
            <div className="block">
              <div
                onClick={() => setIsJobsOpen(!isJobsOpen)}
                className={`flex items-center justify-between px-3 py-2 rounded cursor-pointer ${
                  pathname.startsWith("/manage-applicants") || pathname.startsWith("/manage-careers")
                    ? "bg-gray-700"
                    : "hover:bg-gray-600"
                }`}
              >
                <div className="flex items-center gap-3">
                  <FaBriefcase className="text-lg" />
                  {isOpen && <span>Manage Jobs</span>}
                </div>
                {isOpen && (isJobsOpen ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />)}
              </div>
              {isOpen && isJobsOpen && (
                <div className="pl-10 mt-2 space-y-1 text-gray-300">
                  <ol className="list-disc">
                    <li>
                      <Link
                        href="/manage-applicants"
                        className={`block px-2 py-2 rounded ${
                          pathname.startsWith("/manage-applicants") ? "bg-gray-700" : "hover:bg-gray-600"
                        }`}
                      >
                        Manage Applicants
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/manage-careers"
                        className={`block px-2 py-2 rounded ${
                          pathname.startsWith("/manage-careers") ? "bg-gray-700" : "hover:bg-gray-600"
                        }`}
                      >
                        Create Job
                      </Link>
                    </li>
                  </ol>
                </div>
              )}
            </div>
          </>
        )}

        {/* Users — super admin only */}
        {isSuperAdmin && (
          <>
            {isOpen && <div className="text-xs uppercase text-gray-400 pt-4">Users</div>}
            <div className="block">
              <div
                onClick={() => setIsUserOpen(!isUserOpen)}
                className={`flex items-center justify-between px-3 py-2 rounded cursor-pointer ${
                  pathname.startsWith("/manage-requestedusers") || pathname.startsWith("/manage-users")
                    ? "bg-gray-700"
                    : "hover:bg-gray-600"
                }`}
              >
                <div className="flex items-center gap-3">
                  <FaBriefcase className="text-lg" />
                  {isOpen && <span>Manage Users</span>}
                </div>
                {isOpen && (isUserOpen ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />)}
              </div>
              {isOpen && isUserOpen && (
                <div className="pl-10 mt-2 space-y-1 text-gray-300">
                  <ol className="list-disc">
                    <li>
                      <Link
                        href="/manage-requestedusers"
                        className={`block px-2 py-2 rounded ${
                          pathname.startsWith("/manage-requestedusers") ? "bg-gray-700" : "hover:bg-gray-600"
                        }`}
                      >
                        Requested Users
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/manage-users"
                        className={`block px-2 py-2 rounded ${
                          pathname.startsWith("/manage-users") ? "bg-gray-700" : "hover:bg-gray-600"
                        }`}
                      >
                        Users
                      </Link>
                    </li>
                  </ol>
                </div>
              )}
            </div>
          </>
        )}

        {/* Listing — super admin OR listing permission */}
        {canListing && (
          <>
            {isOpen && <div className="text-xs uppercase text-gray-400 pt-4">Listing</div>}
            <div className="block">
              <div
                onClick={() => setIsMediaOpen(!isMediaOpen)}
                className={`flex items-center justify-between px-3 py-2 rounded cursor-pointer ${
                  pathname.startsWith("/manage-listing") ||
                  pathname.startsWith("/new-listing") ||
                  pathname.startsWith("/not-approved-listing")
                    ? "bg-gray-700"
                    : "hover:bg-gray-600"
                }`}
              >
                <div className="flex items-center gap-3">
                  <FaRegFileAlt className="text-lg" />
                  {isOpen && <span>Coworking Listing</span>}
                </div>
                {isOpen && (isMediaOpen ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />)}
              </div>
              {isOpen && isMediaOpen && (
                <div className="pl-10 mt-2 space-y-1 text-gray-300">
                  <ol className="list-disc">
                    <li>
                      <Link
                        href="/manage-listing"
                        className={`block px-2 py-2 rounded ${
                          pathname.startsWith("/manage-listing") ? "bg-gray-700" : "hover:bg-gray-600"
                        }`}
                      >
                        All listing
                      </Link>
                    </li>
                  </ol>
                </div>
              )}
            </div>
          </>
        )}

        {/* Enquiry — super admin only */}
        {isSuperAdmin && (
          <>
            {isOpen && <div className="text-xs uppercase text-gray-400 pt-4">Custom</div>}
            {navLink(
              "/manage-contacts",
              <IoIosContact className="text-lg" />,
              "Contact Us",
              (p) => p.startsWith("/manage-contacts")
            )}
            {navLink(
              "/media-enquiry",
              <IoIosContact className="text-lg" />,
              "Property Wise Enquiry",
              (p) => p.startsWith("/media-enquiry")
            )}
          </>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
