import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaGithub,
  FaDribbble,
  FaWhatsapp,
  FaPhoneAlt,
} from "react-icons/fa";
import { Outfit } from "next/font/google";

const outfit = Outfit({
  weight: ["400", "500", "300", "600", "700", "900", "800"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
});

const Footer = () => {
  return (
    <footer className="bg-black pt-16">
      <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
        <div className="md:flex w-full md:justify-between">
          <div className="grid grid-cols-2 w-full gap-8 sm:gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-100 uppercase">
                Network Area
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-2">
                  <Link
                    href="/filters?city=Noida&listing_type=coworking&search="
                    className="hover:underline"
                  >
                    Coworking Office In Noida
                  </Link>
                </li>
                <li className="mb-2">
                  <Link
                    href="/filters?city=Delhi&listing_type=coworking&search="
                    className="hover:underline"
                  >
                    Coworking Office In Delhi
                  </Link>
                </li>
                <li className="mb-2">
                  <Link
                    href="/filters?city=Gurgaon&listing_type=coworking&search="
                    className="hover:underline"
                  >
                    Coworking Office In Gurugram
                  </Link>
                </li>
                <li className="mb-2">
                  <Link
                    href="/filters?city=Greater%20Noida&listing_type=coworking&search="
                    className="hover:underline"
                  >
                    Coworking Office In Gr. Noida
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-100 uppercase">
                Resources
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-2">
                  <Link href="/" className="hover:underline">
                    Coworking Profit Calculator
                  </Link>
                </li>
                <li className="mb-2">
                  <Link href="/" className="hover:underline">
                    Office Space Calculator
                  </Link>
                </li>
                <li className="mb-2">
                  <Link href="/" className="hover:underline">
                    Stamp Duty Calculator
                  </Link>
                </li>
                <li className="mb-2">
                  <Link href="/" className="hover:underline">
                    Market Analysis
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-100 uppercase">
                About us
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-2">
                  <Link href="/blogs" className="hover:underline">
                    Blogs
                  </Link>
                </li>
                <li className="mb-2">
                  <Link href="/about-us" className="hover:underline">
                    About us
                  </Link>
                </li>
                <li className="mb-2">
                  <Link href="/contact-us" className="hover:underline">
                    Contact us
                  </Link>
                </li>
                <li className="mb-2">
                  <Link href="/login" className="hover:underline">
                    Agents
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-100 uppercase">
                Legal
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <Link href="/privacy-policy" className="hover:underline">
                    Privacy Policy
                  </Link>
                </li>
                <li className="mb-4">
                  <Link href="/terms-and-condition" className="hover:underline">
                    Terms and Condition
                  </Link>
                </li>
              </ul>
            </div>

            <div className="max-sm:w-screen max-sm:pr-4">
              <h2 className="mb-6 text-sm font-semibold text-gray-100 uppercase">
                ABOUT
              </h2>
              <p className="text-gray-500 tracking-widest w-full text-sm">
                The Coworks helped me out with urgent accommodation booking. We
                were looking for the accommodation from quite a while as we had
                no place to go. Assuring & calm, they have been very
                co-operative and helpful.
              </p>
            </div>
          </div>
        </div>
        <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
        <div className="sm:flex sm:items-center sm:justify-between">
          <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">
            © 2025{" "}
            <Link href="/" className="hover:underline">
              The Coworks
            </Link>
            . All Rights Reserved.
          </span>
          <div className="flex mt-4 sm:justify-center sm:mt-0">
            <a
              href="https://wa.me/919911232669"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-100 dark:hover:text-white"
              aria-label="Chat on WhatsApp"
            >
              <FaWhatsapp className="w-4 h-4" />
            </a>
            <a
              href="tel:9911232669"
              className="text-gray-500 hover:text-gray-100 dark:hover:text-white ms-5"
              aria-label="Call us"
            >
              <FaPhoneAlt className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-gray-100 dark:hover:text-white ms-5"
              aria-label="Facebook page"
            >
              <FaFacebookF className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-gray-100 dark:hover:text-white ms-5"
              aria-label="Twitter page"
            >
              <FaTwitter className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-gray-100 dark:hover:text-white ms-5"
              aria-label="GitHub account"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-gray-100 dark:hover:text-white ms-5"
              aria-label="Dribbble account"
            >
              <FaDribbble className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
