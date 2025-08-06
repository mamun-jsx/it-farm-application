import { Link } from "react-router-dom";

const IndustriesWeServe = ({ items }) => {
  // Generate a consistent color for each industry based on its index
  const getColorClasses = (index) => {
    const colors = [
      "from-blue-500 to-blue-600",
      "from-purple-500 to-purple-600",
      "from-primary to-primary/80",
      "from-orange-500 to-orange-600",
      "from-pink-500 to-pink-600",
      "from-indigo-500 to-indigo-600",
      "from-teal-500 to-teal-600",
      "from-red-500 to-red-600",
      "from-yellow-500 to-yellow-600",
      "from-cyan-500 to-cyan-600",
      "from-emerald-500 to-emerald-600",
      "from-violet-500 to-violet-600",
    ];
    return colors[index % colors.length];
  };

  return (
    <section className="py-16 max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl md:text-center text-left font-bold text-gray-900 mb-4">
          Industries <strong className="text-primary">We Serve</strong>
        </h2>
        <p className="text-lg md:text-center text-left text-gray-600 max-w-2xl mx-auto">
          We deliver tailored solutions across diverse industries, bringing
          expertise and innovation to every sector we serve.
        </p>
      </div>

      {/* Industries Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items?.map((item, i) => (
          <div
            key={i}
            className="group relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100   overflow-hidden"
          >
            {/* Decorative gradient bar */}
            <div
              className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${getColorClasses(
                i
              )}`}
            />

            {/* Decorative circle */}
            <div className="relative mb-4">
              <div
                className={`w-16 h-16 rounded-full animate-pulse bg-gradient-to-br ${getColorClasses(
                  i
                )} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}
              />
              <div
                className={`absolute top-2 left-2 w-12 h-12 rounded-full bg-gradient-to-br ${getColorClasses(
                  i
                )} opacity-80 flex items-center justify-center`}
              >
                <span className="text-white font-bold text-lg">
                  {(i + 1).toString().padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Industry name */}
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-gray-800 transition-colors duration-300 leading-tight text-center">
              {item}
            </h3>

            {/* Subtle background pattern on hover */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-gray-100 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        ))}
      </div>

      {/* Call to action */}
      <div className="text-center mt-12">
        <p className="text-gray-600 mb-6 md:text-center text-left">
          Don't see your industry? We adapt our solutions to meet your specific
          needs.
        </p>
        <Link to={"/contact-us"}>
          <button
            onClick={() => scrollTo(0, 0)}
            className="inline-flex mt-2 animate-bounce items-center gap-2 bg-primary text-white font-semibold px-8 py-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 cursor-pointer"
          >
            Get Started Todays
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </Link>
      </div>
    </section>
  );
};

export default IndustriesWeServe;
