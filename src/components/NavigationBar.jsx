import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/ff-logo.png";

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-1/2 rounded transform -translate-x-1/2 w-full md:w-[70%] md:top-2 h-16 bg-black text-white flex items-center justify-between px-8 z-50 shadow-md">
      <a href="/" className="flex flex-row items-center gap-4">
        <img src={Logo} alt="ff - Logo" className="max-h-10" />
        <h1 className="font-bold text-lg">Fake Fun - Running</h1>
      </a>
      {/* Desktop Menu */}
      {/* <ul className="hidden md:flex list-none m-0 p-0">
        <li className="mx-4">
          <a href="/" className="text-white no-underline hover:underline">
            Home
          </a>
        </li>
        <li className="mx-4">
          <a href="/about" className="text-white no-underline hover:underline">
            About
          </a>
        </li>
        <li className="mx-4">
          <a
            href="/contact"
            className="text-white no-underline hover:underline"
          >
            Contact
          </a>
        </li>
      </ul> */}
      <button
        onClick={() => navigate("/faker")}
        className="hidden md:block bg-white text-black font-medium px-6 py-3 rounded hover:bg-gray-300 transition-colors"
      >
        Get Started
      </button>
      {/* Mobile Hamburger */}
      <button
        className="md:hidden flex items-center justify-center"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
          <path
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-black text-white flex flex-col items-center py-4 shadow-lg md:hidden">
          {/* <a
            href="/"
            className="py-2 px-4 w-full text-center hover:bg-gray-800"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </a>
          <a
            href="/about"
            className="py-2 px-4 w-full text-center hover:bg-gray-800"
            onClick={() => setMenuOpen(false)}
          >
            About
          </a>
          <a
            href="/contact"
            className="py-2 px-4 w-full text-center hover:bg-gray-800"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a> */}
          <button
            onClick={() => {
              setMenuOpen(false);
              navigate("/faker");
            }}
            className="bg-white text-black font-medium px-6 py-3 rounded hover:bg-gray-300 transition-colors mt-2 w-11/12"
          >
            Get Started
          </button>
        </div>
      )}{" "}
    </nav>
  );
};

export default Navbar;
