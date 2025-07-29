import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-6">
      {/* Animated "404" */}

      <h1 className="text-[100px] md:text-[150px] font-extrabold bg-gradient-to-r from-[#04622E] to-green-600 bg-clip-text text-transparent animate-bounce">
        404
      </h1>
      {/* Subtitle */}
      <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
        Oops! Page Not Found
      </h2>

      {/* Message */}
      <p className="text-gray-500 mt-3 text-center max-w-md">
        The page you’re looking for might have been removed or is temporarily
        unavailable.
      </p>

      {/* Action Buttons */}
      <div className="mt-6 flex gap-4">
        <Link
          to="/"
          className="px-6 py-2 bg-[#04622E] text-white rounded-md hover:bg-lime-700 transition"
        >
          Go Home
        </Link>
        <Link
          to="/contact-us"
          className="px-6 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 transition"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
