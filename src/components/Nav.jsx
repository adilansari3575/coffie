import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Menu", path: "/menu" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50 ">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/">
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#6b4226] cursor-pointer tracking-wide">
            CoffeeCo ☕
          </h1>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8 text-gray-700 font-medium">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `cursor-pointer transition duration-200 ${
                  isActive ? "text-[#6b4226] font-semibold" : "hover:text-[#6b4226]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Auth Buttons */}
          <div className="ml-6 flex space-x-4">
            <Link
              to="/login"
              className="px-10 py-2 border-2 border-[#6b4226] text-[#6b4226] rounded-full font-medium hover:bg-[#6b4226] hover:text-white transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-10 py-2 bg-[#6b4226] text-white rounded-full font-medium hover:bg-[#4b2e20] transition"
            >
              Register
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `block transition ${
                  isActive ? "text-[#6b4226] font-semibold" : "hover:text-[#6b4226]"
                }`
              }
              onClick={() => setIsOpen(false)} // close after click
            >
              {link.name}
            </NavLink>
          ))}

          {/* Auth Buttons for mobile */}
          <div className="pt-4 flex flex-col space-y-3">
            <Link
              to="/login"
              className="px-4 py-2 border-2 border-[#6b4226] text-[#6b4226] rounded-full text-center hover:bg-[#6b4226] hover:text-white transition"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 bg-[#6b4226] text-white rounded-full text-center hover:bg-[#4b2e20] transition"
              onClick={() => setIsOpen(false)}
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
