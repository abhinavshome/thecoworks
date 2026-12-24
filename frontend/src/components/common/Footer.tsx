import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaWhatsapp,
  FaPhoneAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          <div>
            <h2 className="mb-4 text-xs font-semibold text-white uppercase tracking-wider">
              Network Area
            </h2>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <Link
                  href="/filters?city=Noida&listing_type=coworking"
                  className="hover:text-[#42be8d] transition-colors"
                >
                  Coworking Office In Noida
                </Link>
              </li>
              <li>
                <Link
                  href="/filters?city=Delhi&listing_type=coworking"
                  className="hover:text-[#42be8d] transition-colors"
                >
                  Coworking Office In Delhi
                </Link>
              </li>
              <li>
                <Link
                  href="/filters?city=Gurgaon&listing_type=coworking"
                  className="hover:text-[#42be8d] transition-colors"
                >
                  Coworking Office In Gurugram
                </Link>
              </li>
              <li>
                <Link
                  href="/filters?city=Greater%20Noida&listing_type=coworking"
                  className="hover:text-[#42be8d] transition-colors"
                >
                  Coworking Office In Gr. Noida
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold text-white uppercase tracking-wider">
              Resources
            </h2>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <Link
                  href="/filters?listing_type=coworking"
                  className="hover:text-[#42be8d] transition-colors"
                >
                  Explore Coworking Spaces
                </Link>
              </li>
              <li>
                <Link
                  href="/filters?listing_type=office_space"
                  className="hover:text-[#42be8d] transition-colors"
                >
                  Explore Office Spaces
                </Link>
              </li>
              <li>
                <Link
                  href="/stamp-duty-cal"
                  className="hover:text-[#42be8d] transition-colors"
                >
                  Stamp Duty Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/list-your-space"
                  className="hover:text-[#42be8d] transition-colors"
                >
                  List Your Space
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold text-white uppercase tracking-wider">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <Link
                  href="/blogs"
                  className="hover:text-[#42be8d] transition-colors"
                >
                  Blogs
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className="hover:text-[#42be8d] transition-colors"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="hover:text-[#42be8d] transition-colors"
                >
                  Contact us
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="hover:text-[#42be8d] transition-colors"
                >
                  Partner Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-semibold text-white uppercase tracking-wider">
              Legal
            </h2>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-[#42be8d] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-condition"
                  className="hover:text-[#42be8d] transition-colors"
                >
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-3">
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
                height={34}
                className="object-contain"
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Curated coworking spaces, private offices, and managed workspaces
              across India with zero brokerage and dedicated support.
            </p>
          </div>
        </div>

        <hr className="my-8 border-gray-800" />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <span className="text-sm text-gray-400">
            © 2026{" "}
            <Link href="/" className="hover:text-[#42be8d] transition-colors">
              The Coworks
            </Link>
            . All Rights Reserved.
          </span>

          <div className="flex items-center gap-5">
            <a
              href="https://wa.me/919911232669"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#42be8d] transition-colors"
              aria-label="Chat on WhatsApp"
            >
              <FaWhatsapp className="w-4 h-4" />
            </a>
            <a
              href="tel:9911232669"
              className="text-gray-400 hover:text-[#42be8d] transition-colors"
              aria-label="Call us"
            >
              <FaPhoneAlt className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-[#42be8d] transition-colors"
              aria-label="Facebook page"
            >
              <FaFacebookF className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-[#42be8d] transition-colors"
              aria-label="Twitter page"
            >
              <FaTwitter className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-[#42be8d] transition-colors"
              aria-label="LinkedIn page"
            >
              <FaLinkedinIn className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
