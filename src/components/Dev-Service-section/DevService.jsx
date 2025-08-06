import { Link } from "react-router-dom";

const DevService = ({ subTitle, title, devService }) => {
  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 mt-10 md:mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h2 className="font-black text-xl md:text-2xl lg:text-3xl text-secondary">
            Our {title}
          </h2>
          {subTitle && (
            <p className=" mt-4 text-[10px] md:text-sm font-semibold text-primary uppercase tracking-wider mb-4 inline-block px-4 py-2 bg-blue-100 rounded-full">
              {subTitle}
            </p>
          )}
          <div className="w-24 h-1 rounded-full"></div>
        </div>

        {/* Services in Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {devService?.map((service, i) => (
            <div
              key={i}
              className="group flex flex-col items-center p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 border"
            >
              {/* Service Name */}
              <h3 className="text-xl md:text-2xl font-bold mb-4 group-hover:text-primary transition-colors duration-300">
                {service?.name}
              </h3>

              {/* Service Description */}
              <p className="text-slate-600 text-base leading-relaxed">
                {service?.description}
              </p>

              {/* Decorative Line */}
              <div className="w-12 h-0.5 bg-primary mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-10">
          <p className=" mb-6 text-lg">
            Ready to get started with our services?
          </p>
          <Link to={"/contact-us"}>
            <button
              onClick={() => scrollTo(0, 0)}
              className="inline-flex items-center gap-2 animate-bounce bg-primary text-white font-semibold px-8 py-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 cursor-pointer"
            >
              Contact Us Today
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
      </div>
    </section>
  );
};

export default DevService;
