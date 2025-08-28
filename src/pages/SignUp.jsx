import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password || !confirm) {
      setError("Please fill all fields");
    } else if (password !== confirm) {
      setError("Passwords do not match");
    } else {
      setError("");
      alert("SignUp Successful (Demo)");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-[#f5f2ed] to-[#e6ded6] px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-2xl border-t-4 border-[#6b4226] mt-15">
        <h2 className="text-3xl font-bold text-center text-[#6b4226] mb-2">Sign Up</h2>
        <p className="text-gray-600 text-center mb-6">Create your account ☕</p>

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#6b4226] focus:outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#6b4226] focus:outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#6b4226] focus:outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#6b4226] focus:outline-none transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#6b4226] text-white py-2 rounded-lg font-semibold hover:bg-[#4b2e20] transition transform hover:scale-105"
          >
            Register
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-[#6b4226] font-medium hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
