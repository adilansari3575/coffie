import React from "react";
import { Link } from "react-router-dom";

export default function CoffeeHome() {
  return (
    <div className="bg-[#f5f2ed] text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-16 md:py-24 bg-gradient-to-r from-[#f5f2ed] to-[#e6ded6]">
        <div className="max-w-lg">
          <h2 className="text-4xl md:text-6xl font-bold text-[#4b2e20] leading-tight">
            Freshly Brewed Coffee <br /> Just for You ☕
          </h2>
          <p className="mt-4 mb-8 text-lg text-gray-600">
            Discover the rich taste of hand-picked coffee beans. Brewed with love and passion.
          </p>
          <Link
            to="/order" 
           state={{ from: "home" }} 
           className="mt-8 px-6 py-3   bg-[#6b4226] text-white font-semibold rounded-full shadow-md hover:bg-[#4b2e20] transition hover:scale-105">
            Order Now
          </Link>
        </div>
        <div className="mt-10 md:mt-0">
          <img
               src="/image/coffee-image.png"
            alt="Coffee Splash with No Background"
            className="w-80 md:w-[750px] rounded-2xl  "
          />
        </div>
      </section>

      {/* Features */}
      <section className="px-10 py-16">
        <h3 className="text-3xl font-bold text-center text-[#4b2e20] mb-10">
          Why Choose Us?
        </h3>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg">
            <h4 className="text-xl font-semibold text-[#6b4226]">Premium Beans</h4>
            <p className="mt-2 text-gray-600">
              Sourced from the best farms worldwide, ensuring top-notch flavor.
            </p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg">
            <h4 className="text-xl font-semibold text-[#6b4226]">Freshly Brewed</h4>
            <p className="mt-2 text-gray-600">
              Every cup is freshly brewed to perfection, just for you.
            </p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg">
            <h4 className="text-xl font-semibold text-[#6b4226]">Cozy Ambience</h4>
            <p className="mt-2 text-gray-600">
              Experience warmth and comfort with every visit to our café.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
