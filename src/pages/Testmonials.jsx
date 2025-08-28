import React from "react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Emily Johnson",
      feedback:
        "The best coffee I’ve ever had! The ambiance is so cozy and the staff is super friendly. Highly recommend CoffeeCo!",
      img: "https://randomuser.me/api/portraits/women/65.jpg"
    },
    {
      name: "Michael Smith",
      feedback:
        "Absolutely love their cappuccino! Fresh beans and the taste is always consistent. CoffeeCo is my go-to café.",
      img: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Sophia Williams",
      feedback:
        "I enjoy working from here – free WiFi, great coffee, and a comfortable environment. Perfect for productivity!",
      img: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Amit Sharma",
      feedback:
        "Best coffee in town! I visit every morning before work, and it always makes my day better.",
      img: "https://randomuser.me/api/portraits/men/76.jpg"
    },
    {
      name: "Emma Watson",
      feedback:
        "Love the cappuccino here, and the interiors are beautiful!",
      img: "https://randomuser.me/api/portraits/women/12.jpg"
    }
  ];

  return (
    <div className="bg-[#f5f2ed] text-gray-800 font-sans">
      {/* Testimonials Hero */}
      <section className="px-10 py-16 text-center bg-gradient-to-r from-[#f5f2ed] to-[#e6ded6] mt-8">
        <h2 className="text-4xl md:text-5xl font-bold text-[#4b2e20] ">
          What Our Customers Say 
        </h2>
        <p className="mt-4 text-lg text-gray-600">
          We love making coffee, but we love our customers even more!
        </p>
      </section>

      {/* Reviews Section */}
      <section className="px-6 py-16">
        {/* Scrollable container */}
        <div className="flex gap-6 overflow-x-auto scrollbar-hide">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="min-w-[280px] md:min-w-[320px] bg-white rounded-xl shadow-md hover:shadow-lg transition p-6 text-center flex-shrink-0 hover:scale-105 duration-300"
            >
              <img
                src={review.img}
                alt={review.name}
                className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-[#6b4226]"
              />
              <p className="text-gray-700 italic mb-3">"{review.feedback}"</p>
              <h4 className="mt-2 font-semibold text-[#6b4226]">
                {review.name}
              </h4>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
