"use client";

import { Link } from "react-router-dom";

const ServiceCard = ({ item, basePath = "web-development" }) => {
  const { id, title, headline, shortDescription, icon } = item || {};
  const linkTo = `/${basePath}/${id}`;

  return (
    <div className="group bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      {/* Header with icon and title */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-shrink-0 w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
          <img
            src={icon}
            alt=""
            className="w-6 h-6"
          />
        </div>
        <h2 className="text-xl font-bold text-gray-900 group-hover:text-emerald-700 transition-colors" title={title}>
          {title.slice(0, 28)}
        </h2>
      </div>

      {/* Content */}
      <div className="space-y-3 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 leading-tight">
          {headline}
        </h3>
        <p className="text-gray-600 leading-relaxed line-clamp-3">
          {shortDescription}
        </p>
      </div>

      {/* CTA Link */}
      <Link
        onClick={() => scrollTo(0, 0)}
        to={linkTo}
        className="inline-flex items-center gap-2 text-emerald-700 font-medium hover:text-emerald-800 transition-colors group/link"
      >
        <span>Learn More</span>
        <svg
          className="w-4 h-4 transition-transform group-hover/link:translate-x-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </Link>
    </div>
  );
};

export default ServiceCard;
