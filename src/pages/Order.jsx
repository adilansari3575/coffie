import React, { useState } from "react";

export default function Order() {
  const [cart, setCart] = useState([]);

  const menu = [
    { id: 1, name: "Espresso", price: 120, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIkSzBEyY-eLj-fnz9mfX4CdXs7YqQ1Yq5av8zicJZA0ajXblrSP4YMayriuBs406xfsg&usqp=CAU" },
    { id: 2, name: "Cappuccino", price: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2NLR-xA0HiR0_UuvRdAvuggWXszUfmk9iRL0aLesv7ZLRiVfdI_lVEFLbS0x3_tXajeA&usqp=CAU" },
    { id: 3, name: "Latte", price: 180, img: "data:image/jpeg;base64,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" },
    { id: 4, name: "Mocha", price: 200, img: "https://gosumitup.com/wp-content/uploads/2022/04/Coffee-Powder-Coffee-Beans-1024x682.jpg" },
  ];

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="bg-[#f5f2ed] min-h-screen p-10 font-sans">
      <h2 className="text-4xl font-bold text-center text-[#4b2e20] mb-10 mt-15">
        ☕ Order Your Coffee
      </h2>

      {/* Menu Items */}
      <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">
        {menu.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md p-4 hover:scale-105 transition transform"
          >
            <img
              src={item.img}
              alt={item.name}
              className="rounded-lg h-40 w-full object-cover"
            />
            <h3 className="mt-4 text-xl font-semibold text-[#6b4226]">
              {item.name}
            </h3>
            <p className="text-gray-600">₹ {item.price}</p>
            <button
              onClick={() => addToCart(item)}
              className="mt-3 bg-[#6b4226] text-white py-2 px-4 rounded-lg hover:bg-[#4b2e20] transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Cart Section */}
      <div className="mt-16 bg-white p-8 rounded-xl shadow-md">
        <h3 className="text-2xl font-bold text-[#6b4226] mb-4">🛒 Your Cart</h3>
        {cart.length === 0 ? (
          <p className="text-gray-600">Your cart is empty.</p>
        ) : (
          <div>
            <ul className="space-y-3">
              {cart.map((item, index) => (
                <li
                  key={index}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <span>{item.name}</span>
                  <span>₹ {item.price}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex justify-between font-semibold text-lg">
              <span>Total:</span>
              <span>₹ {totalPrice}</span>
            </div>
            <button className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
