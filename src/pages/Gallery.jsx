import React, { useState } from "react";

export default function Gallery() {
  const [showMore, setShowMore] = useState(false);

  const galleryImages = [
    "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiVBz3gH0U4e-emBQrkHjQeAYE2UvloZBh2w&s",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
    "https://images.unsplash.com/photo-1510626176961-4b57d4fbad03",
    "https://images.unsplash.com/photo-1511920170033-f8396924c348",
    "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9",
    "https://images.unsplash.com/photo-1517685352821-92cf88aee5a5",
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
  ];

  // Agar showMore true hai to sab dikhao, warna sirf 6
  const visibleImages = showMore ? galleryImages : galleryImages.slice(0, 6);

  return (
    <div className="bg-[#f5f2ed] text-gray-800 font-sans">
      {/* Gallery Hero */}
      <section className="px-10 py-16 text-center bg-gradient-to-r from-[#f5f2ed] to-[#e6ded6] mt-8">
        <h2 className="text-4xl md:text-5xl font-bold text-[#4b2e20]">
          Coffee Moments ☕
        </h2>
        <p className="mt-4 text-lg text-gray-600">
          A glimpse into the aroma, warmth, and vibes of CoffeeCo.
        </p>
      </section>

      {/* Gallery Grid */}
      <section className="px-10 py-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {visibleImages.map((src, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition"
            >
              <img
                src={src}
                alt={`Coffee ${index + 1}`}
                className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>

        {/* Show More / Show Less button */}
        <div className="text-center mt-10">
          <button
            onClick={() => setShowMore(!showMore)}
            className="px-6 py-2 bg-[#6b4226] text-white rounded-xl shadow hover:bg-[#4b2e20] transition"
          >
            {showMore ? "Show Less" : "Show More"}
          </button>
        </div>
      </section>
    </div>
  );
}
