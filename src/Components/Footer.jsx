import {
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
  FaFacebookF,
} from "react-icons/fa6";
import { FooterLogo } from "../assets/assets";

export default function Footer() {
  return (
    <footer className="bg-[#121212] relative overflow-hidden text-gray-300 pt-10 pb-30">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row sm:justify-around sm:gap-8 gap-10">
        <div className="sm:pr-20">
          <div className="flex items-center gap-2">
            <img src={FooterLogo} alt="Biosynthesie" className="w-32 sm:w-40" />
          </div>
          <p className="mt-4 text-sm">
            Monitor crop health in real-time with
            <br className="hidden sm:block" />
            smart tools that detect issues early
            <br className="hidden sm:block" />
            and protect your yield.
          </p>
          <div className="flex gap-4 mt-4 text-lg">
            <FaInstagram className="cursor-pointer hover:text-[#E4405F]" />
            <FaXTwitter className="cursor-pointer hover:text-black" />
            <FaLinkedinIn className="cursor-pointer hover:text-[#0A66C2]" />
            <FaFacebookF className="cursor-pointer hover:text-[#1877F2]" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:justify-around sm:gap-16 gap-10">
          <div>
            <h3 className="text-white font-semibold mb-3">COMPANY</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Product
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">RESOURCE</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Customer Stories
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Payments
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">CAREER</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  Jobs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Hiring
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  News
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Tips & Tricks
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3">HELP</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Support
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-22 flex w-full justify-center">
        <h3 className="text-[2.5rem] sm:text-[4rem] md:text-[150px] text-[#FFFFFF] opacity-10 text-center select-none tracking-wider sansation-bold">
          REEP TO GROW
        </h3>
      </div>
    </footer>
  );
}
