import React from "react";

const DevService = ({ subTitle, title, devService, picture, altText }) => {
  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8">
      <h2 className="font-black text-xl md:text-2xl lg:text-3xl text-secondary mb-4 md:mb-6 text-center">
        Our {title}
      </h2>

      <main className="flex flex-col md:flex-row items-center gap-10 max-w-6xl mx-auto">
        {/* Left Side Image */}
        <div className="w-full md:w-1/2">
          <img
            src={picture}
            alt={altText}
            className="w-full h-auto rounded-xl shadow-md object-cover"
          />
        </div>

        {/* Right Side Content */}
        <div className="w-full md:w-1/2">
          {subTitle && (
            <p className="text-sm font-medium text-indigo-600 uppercase mb-4">
              {subTitle}
            </p>
          )}
          {devService?.map((service, i) => (
            <div key={i} className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                🔹 {service?.name}
              </h3>
              <p className="text-gray-700 text-base leading-relaxed mt-1">
                {service?.description}
              </p>
            </div>
          ))}
        </div>
      </main>
    </section>
  );
};

export default DevService;
