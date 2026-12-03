import Link from 'next/link'
import { FaFacebookF, FaTwitter, FaGithub, FaDribbble } from "react-icons/fa";
import { Outfit } from "next/font/google";

const outfit = Outfit({
  weight: ['400', '500', '300', '600', '700', '900', '800'],
  style: ['normal'],
  subsets: ['latin'],
  display: 'swap',
})

const Footer = () => {
  return (
    <footer className="bg-black pt-16">
      <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
        <div className="md:flex w-full md:justify-between">
          <div className="grid grid-cols-2 w-full gap-8 sm:gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-100 uppercase">Services</h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <Link href="/" className="hover:underline">Buy</Link>
                </li>
                <li className="mb-4">
                  <Link href="/" className="hover:underline">Sell</Link>
                </li>
                <li className="mb-4">
                  <Link href="/" className="hover:underline">Flyhomes Cash Offer</Link>
                </li>
                <li className="mb-4">
                  <Link href="/" className="hover:underline">Buy Before You Sell</Link>
                </li>
              </ul>
            </div> 

            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-100 uppercase">Resources</h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <Link href="/" className="hover:underline">Blog</Link>
                </li>
                <li>
                  <Link href="/" className="hover:underline">Neighborhood Guide</Link>
                </li>
                <li>
                  <Link href="/" className="hover:underline">Cost of Living</Link>
                </li>
                <li>
                  <Link href="/" className="hover:underline">Market Analysis</Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-100 uppercase">About us</h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <Link href="/" className="hover:underline">Contact us</Link>
                </li>
                <li>
                  <Link href="/" className="hover:underline">Agents</Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-100 uppercase">Partners</h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <Link href="/" className="hover:underline">Mortgage</Link>
                </li>
              </ul>
            </div>

            <div className='max-sm:w-screen max-sm:pr-4'>
              <h2 className="mb-6 text-sm font-semibold text-gray-100 uppercase">ABOUT</h2>
              <p className='text-gray-500 tracking-widest w-full text-sm'>
                DEMO helped me out with urgent accommodation booking. We were looking for the accommodation from quite a while as we had no place to go. Assuring & calm, they have been very co-operative and helpful.
              </p>
            </div>
          </div>
        </div>
        <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
        <div className="sm:flex sm:items-center sm:justify-between">
          <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">
            © 2024 <Link href="/" className="hover:underline">DEMO</Link>. All Rights Reserved.
          </span>
          <div className="flex mt-4 sm:justify-center sm:mt-0">
            <a href="#" className="text-gray-500 hover:text-gray-100 dark:hover:text-white" aria-label="Facebook page">
              <FaFacebookF className="w-4 h-4" />
            </a>
            <a href="#" className="text-gray-500 hover:text-gray-100 dark:hover:text-white ms-5" aria-label="Twitter page">
              <FaTwitter className="w-4 h-4" />
            </a>
            <a href="#" className="text-gray-500 hover:text-gray-100 dark:hover:text-white ms-5" aria-label="GitHub account">
              <FaGithub className="w-4 h-4" />
            </a>
            <a href="#" className="text-gray-500 hover:text-gray-100 dark:hover:text-white ms-5" aria-label="Dribbble account">
              <FaDribbble className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="flex justify-center flex-col items-center w-full text-sm bg-blue-800 text-white px-3 py-3 md:py-5">
        <div className="text-center tracking-wider">
          <p className={`text-sm`}>
            Copyright © 2024 -
            {" "}
            <Link className="font-[500] text-white underline" target="_blank" href="/">
              DEMO
            </Link >
            {" "}
            | Developed & Maintained by
            {" "}
            <Link className="font-[500] text-white underline" target="_blank" href="https://urstechsolution.com/">
              UrstechSolution
            </Link >
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
