import React from "react";
import { Link } from "react-router-dom";

export default function Menu() {
  const coffeeMenu = [
    { name: "Cappuccino", desc: "Espresso with steamed milk and frothy foam.", price: 4.5, img: "https://images.unsplash.com/photo-1511920170033-f8396924c348" },
    { name: "Latte", desc: "Smooth espresso with velvety milk.", price: 4.0, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGYkxW62_3MH2y8M6qoKZSru49fGtLbZkLPQ&s" },
    { name: "Espresso", desc: "Strong and rich single shot of espresso.", price: 3.0, img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93" },
    { name: "Mocha", desc: "Espresso with chocolate, milk & whipped cream.", price: 5.0, img: "https://images.unsplash.com/photo-1510626176961-4b57d4fbad03" },
    { name: "Americano", desc: "Espresso diluted with hot water.", price: 3.5, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEl3xl6JiNjapKgCaPQanPhslgezFWe81Dkg&s" },
    { name: "Macchiato", desc: "Espresso topped with foamed milk.", price: 4.2, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnyWvuweBb5GAPiNK8cX979l_qssbNgQG-ug&s" },
  ];

  // USD → INR conversion rate (example: 1 USD = 83 INR)
  const conversionRate = 83;

  return (
    <div className="bg-[#f5f2ed] text-gray-800 font-sans">
      <section className="px-10 py-16 text-center bg-gradient-to-r from-[#f5f2ed] to-[#e6ded6] mt-10">
        <h2 className="text-4xl md:text-5xl font-bold text-[#4b2e20]">
          Our Coffee Menu ☕
        </h2>
        <p className="mt-4 text-lg text-gray-600">
          Crafted with passion, served with love.
        </p>
      </section>

      <section className="px-10 py-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
          {coffeeMenu.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-5 text-center"
            >
              <img src={item.img} alt={item.name} className="w-full h-48 object-cover rounded-lg mb-4" />
              <h3 className="text-2xl font-semibold text-[#6b4226]">{item.name}</h3>
              <p className="text-gray-600 mt-2">{item.desc}</p>

              {/* Convert and display INR */}
              <p className="mt-1 font-bold text-[#4b2e20] py-5">
                {new Intl.NumberFormat("en-IN", {
                  style: "currency",
                  currency: "INR",
                }).format(item.price * conversionRate)}
              </p>

              <Link
                to={`/order`}
                className="mt-4 px-5 py-2 bg-[#6b4226] text-white rounded-full shadow-md hover:bg-[#4b2e20] transition hover:scale-105"
              >
                Order Now
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
