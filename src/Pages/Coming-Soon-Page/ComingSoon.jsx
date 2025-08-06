import React from "react";
import { Link } from "react-router-dom";

export default function ComingSoon() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-pritext-primary px-4 text-white">
      {/* Top Banner Title */}
      <div className="w-full max-w-3xl text-center">
        <h2 className="text-4xl md:text-5xl font-bold animate-bounce">
          Coming Soon
        </h2>
      </div>

      {/* Text Section */}
      <p className="mt-10 text-xl md:text-2xl font-medium text-center">
        We are going to create something special.
      </p>

      {/* Buttons */}
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          to="/"
          className="px-6 py-2 bg-white text-primary rounded-md hover:bg-gray-200 transition"
        >
          Go to Home
        </Link>
        <Link
          to="/contact-us"
          className="px-6 py-2 bg-white text-primary rounded-md hover:bg-gray-200 transition"
        >
          Contact Us
        </Link>
        <Link
          to="/all-blogs"
          className="px-6 py-2 bg-white text-primary rounded-md hover:bg-gray-200 transition"
        >
          Blog Page
        </Link>
      </div>
    </div>
  );
}
