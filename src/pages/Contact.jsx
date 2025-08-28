import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="bg-[#f5f2ed] text-gray-800 font-sans">
      {/* Contact Hero */}
      <section className="px-10 py-16 text-center bg-gradient-to-r from-[#f5f2ed] to-[#e6ded6] mt-8">
        <h2 className="text-4xl md:text-5xl font-bold text-[#4b2e20]">
          Get in Touch ☎️
        </h2>
        <p className="mt-4 text-lg text-gray-600">
          We'd love to hear from you! Reach out for any queries, feedback, or
          just to say hi.
        </p>
      </section>

      {/* Contact Form & Info */}
      <section className="px-10 py-16 grid md:grid-cols-2 gap-12 items-start">
        {/* Form */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <h3 className="text-2xl font-semibold text-[#6b4226] mb-6">
            Send us a message
          </h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6b4226]"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6b4226]"
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6b4226]"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-[#6b4226] text-white py-3 rounded-lg font-semibold hover:bg-[#4b2e20] transition hover:scale-105"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Info */}
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-[#6b4226]">Our Café</h3>
          <p className="text-gray-700">
            📍 Colony-Road no.-52, Near Rani Satti Mandir, JHUNJHUNU
          </p>
          <p className="text-gray-700">📞 +91 8741882416</p>
          <p className="text-gray-700">✉️ CafeBli@coffeeco.com</p>

          <h4 className="text-xl font-semibold text-[#6b4226] mt-6">
            Opening Hours
          </h4>
          <ul className="text-gray-700">
            <li>Mon - Fri: 8:00 AM - 9:00 PM</li>
            <li>Sat - Sun: 9:00 AM - 10:00 PM</li>
          </ul>

          {/* Map Embed */}
          <div className="mt-6">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d6762.875511326453!2d75.38375990413239!3d28.11924311345119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1755754545085!5m2!1sen!2sin"
              width="600"
              height="450"
              style={{ border: "0" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex gap-6 justify-center bg-[#6b4226] text-white p-6">
        <a
          href="https://facebook.com/yourpage"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaFacebook
            size={30}
            className="hover:text-blue-500 cursor-pointer"
          />
        </a>
        <a
          href="https://instagram.com/yourpage"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram
            size={30}
            className="hover:text-pink-500 cursor-pointer"
          />
        </a>
        <a
          href="https://twitter.com/yourpage"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaTwitter size={30} className="hover:text-sky-400 cursor-pointer" />
        </a>
        <a
          href="https://linkedin.com/yourpage"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin
            size={30}
            className="hover:text-blue-700 cursor-pointer"
          />
        </a>
      </footer>
    </div>
  );
}
