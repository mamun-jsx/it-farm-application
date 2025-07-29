import React from "react";

const DevProcess = ({ title, picture, altText, process }) => {
  return (
    <section className="w-full px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center capitalize text-gray-800 mb-10">
          {title}
        </h2>

        <main className="flex flex-col-reverse md:flex-row items-center gap-10">
          {/* Left: Process Steps */}
          <div className="w-full md:w-1/2">
            {process?.map((proc, i) => (
              <div key={i} className="mb-6 border-l-4 border-primary pl-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Step {i + 1}: {proc?.name}
                </h3>
                <p className="text-gray-700 mt-1 text-base leading-relaxed">
                  {proc?.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right: Image */}
          <div className="w-full md:w-1/2">
            <img
              src={picture}
              alt={altText}
              className="w-full h-auto rounded-xl shadow-md object-cover"
            />
          </div>
        </main>
      </div>
    </section>
  );
};

export default DevProcess;
