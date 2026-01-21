import React from "react";
import { FaFacebookF } from "react-icons/fa";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#05051a] to-[#0b0b2e] text-white font-sans">
      {/* Navbar */}
      <div className="flex justify-between items-center px-10 py-6">
        <h1 className="text-sm tracking-widest text-gray-300">NEXT JS</h1>
        <button className="bg-blue-500 px-4 py-1 rounded text-sm">Cv</button>
      </div>

      {/* Hero Section */}
      <div className="flex flex-col items-center text-center mt-6">
        <h2 className="text-3xl font-semibold">John Wick</h2>
        <p className="text-gray-400 mt-1">Actor and Artist</p>
        <p className="max-w-xl text-sm text-gray-400 mt-4">
          John Wick is a 2014 American neo‑noir action thriller film directed by Chad
          Stahelski. It is Keanu Reeves film.
        </p>

        {/* Social Icons */}
        <div className="flex gap-6 mt-4 text-lg">
          <FaFacebookF />
          

          <span>📘</span>
          <span>🐦</span>
        </div>

        {/* Avatar */}
        <div className="w-28 h-28 rounded-full bg-white mt-6 flex items-center justify-center">
          <img
            src="https://i.imgur.com/8RKXAIV.png"
            alt="avatar"
            className="w-24 h-24 rounded-full"
          />
        </div>
      </div>

      {/* Services */}
      <div className="max-w-5xl mx-auto mt-14 px-6">
        <h3 className="text-xl mb-6">Services I Offer</h3>

        <div className="grid md:grid-cols-3 gap-6">
          {Array(3)
            .fill(0)
            .map((_, i) => (
              <div
                key={i}
                className="bg-gray-100 text-gray-800 p-6 rounded-lg shadow"
              >
                <div className="text-2xl mb-3">🛠</div>
                <h4 className="font-semibold mb-2">Dummy Text</h4>
                <p className="text-sm text-gray-600">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum
                  suscipit ut.
                </p>
                <p className="text-blue-600 text-sm mt-3 cursor-pointer">
                  Dummy text
                </p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}


