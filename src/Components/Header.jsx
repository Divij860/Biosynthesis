import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { Logo } from "../assets/assets";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5 md:py-6">
        <a href="/">
          <img src={Logo} alt="Main Logo" />
        </a>
        <nav className="hidden md:flex items-center bg-[#262A2D] p-[2px] rounded-full space-x-6">
          <a
            href="#"
            className="bg-white text-gray-900 rounded-full px-3 py-2 text-sm"
          >
            Home
          </a>
          <a href="#" className="text-white hover:text-red-500 text-sm px-3 py-1">
            About Us
          </a>
          <a href="#" className="text-white hover:text-red-500 text-sm px-3 py-1">
            Reviews
          </a>
          <a href="#" className="text-white hover:text-red-500 text-sm px-3 py-1">
            Products
          </a>
          <a href="#" className="text-white hover:text-red-500 text-sm px-3 py-1">
            Blog
          </a>
        </nav>
        <div className="hidden md:flex items-center space-x-3">
          <a
            href="#"
            className="relative text-gray-900 text-sm px-3 py-2 transition-all duration-300 before:absolute before:left-0 before:bottom-0 before:w-0 before:h-[2px] before:bg-black before:transition-all before:duration-300 hover:before:w-full hover:translate-y-[-2px]"
          >
            Log in
          </a>
          <a
            href="#"
            className="relative border hover:text-white rounded-full px-4 py-2 text-sm overflow-hidden group"
          >
            <span className="relative  z-10">Sign up Free</span>
            <span
              className="absolute left-0 bottom-0 w-full  h-0 bg-black transition-all duration-500 ease-out group-hover:h-full"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 50%, #000 0%, #000 100%)",
              }}
            />
          </a>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-4">
          <a
            href="#"
            className="block bg-white text-gray-900 rounded-full px-3 py-1"
          >
            Home
          </a>
          <a href="#" className="block">
            About Us
          </a>
          <a href="#" className="block">
            Reviews
          </a>
          <a href="#" className="block">
            Products
          </a>
          <a href="#" className="block">
            Blog
          </a>
          <a href="#" className="block">
            Log in
          </a>
          <a
            href="#"
            className="block bg-gray-900 text-white rounded-full px-4 py-1"
          >
            Sign up Free
          </a>
        </div>
      )}
    </header>
  );
}

export default Navbar;
