import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#6b4226] text-white py-8 mt-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo & About */}
        <div>
          <h1 className="text-2xl font-bold">CoffeeCo ☕</h1>
          <p className="mt-3 text-sm text-gray-200">
            Brewing happiness in every cup.  
            Fresh beans, cozy vibes, and the love of coffee.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Quick Links</h2>
          <ul className="space-y-2 text-gray-200">
            <li><a href="#home" className="hover:text-yellow-300">Home</a></li>
            <li><a href="#about" className="hover:text-yellow-300">About</a></li>
            <li><a href="#menu" className="hover:text-yellow-300">Menu</a></li>
            <li><a href="#gallery" className="hover:text-yellow-300">Gallery</a></li>
            <li><a href="#contact" className="hover:text-yellow-300">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Contact</h2>
          <p className="text-gray-200">📍 123 Coffee Street, Cafe City</p>
          <p className="text-gray-200">📞 +91 98765 43210</p>
          <p className="text-gray-200">✉️ support@coffeeco.com</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-500 mt-8 pt-4 text-center text-sm text-gray-300">
        © {new Date().getFullYear()} CoffeeCo. All rights reserved.
      </div>
    </footer>
  );
}
