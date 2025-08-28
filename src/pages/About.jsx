import React from "react";

export default function About() {
  return (
    <div className="bg-[#f5f2ed] text-gray-800 font-sans">
      {/* About Hero */}
      <section className="px-10 py-20 text-center bg-gradient-to-r from-[#f5f2ed] to-[#e6ded6]">
        <h2 className="text-4xl md:text-5xl font-bold text-[#4b2e20] mt-10">
          About CoffeeCo ☕
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          We believe coffee is more than just a drink – it’s an experience. At CoffeeCo, 
          we’re passionate about serving the finest brews that bring people together. 
        </p>
      </section>

      {/* Story Section */}
      <section className="px-10 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <img
            src="https://images.unsplash.com/photo-1511920170033-f8396924c348"
            alt="Coffee Beans"
            className="rounded-xl shadow-lg opacity-82"
          />
        </div>
        <div>
          <h3 className="text-3xl font-bold text-[#6b4226]">Our Story</h3>
          <p className="mt-4 text-gray-700 leading-relaxed">
            CoffeeCo started with a simple dream: to make every cup of coffee a 
            memorable experience. From sourcing premium beans across the globe to 
            handcrafting each brew with love, our journey has been fueled by passion 
            and dedication.  
          </p>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Today, CoffeeCo stands as a symbol of warmth, connection, and 
            authenticity. Whether it’s your morning espresso or an evening latte, 
            we’re here to make it special.  
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="px-10 py-16 bg-white">
        <div className="grid md:grid-cols-2 gap-10 text-center md:text-left">
          <div className="p-6 bg-[#f5f2ed] rounded-xl shadow-md hover:shadow-lg transition-transform duration-300 hover:scale-105">
            <h4 className="text-2xl font-semibold text-[#6b4226]">Our Mission</h4>
            <p className="mt-3 text-gray-600">
              To deliver freshly brewed happiness in every cup and create 
              moments of joy for our community.  
            </p>
          </div>
          <div className="p-6 bg-[#f5f2ed] rounded-xl shadow-md hover:shadow-lg transition-transform duration-300 hover:scale-105">
            <h4 className="text-2xl font-semibold text-[#6b4226]">Our Vision</h4>
            <p className="mt-3 text-gray-600">
              To be the most loved coffee brand that inspires people to connect, 
              relax, and celebrate life.  
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* <footer className="bg-[#4b2e20] text-white py-6 text-center">
        <p>© 2025 CoffeeCo. All Rights Reserved.</p>
      </footer> */}
    </div>
  );
}
