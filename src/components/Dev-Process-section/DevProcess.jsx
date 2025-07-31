import { CheckCircle } from "lucide-react"

const DevProcess = ({ title, process }) => {
  return (
    <section className="py-16">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            {title}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </div>

        <div className="relative">
          {/* Central vertical line */}
          <div className="absolute left-1/2 transform -translate-x-0.5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-secondary hidden md:block"></div>

          <div className="space-y-12">
            {process?.map((proc, i) => {
              const isEven = i % 2 === 0;
              return (
                <div key={i} className="relative flex items-center group">
                  {/* Mobile layout - single column */}
                  <div className="md:hidden flex items-start gap-4 w-full">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg">
                        <span className="text-white font-bold text-sm">
                          {i + 1}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1 bg-white rounded-2xl p-6 shadow-lg">
                      <div className="flex items-start gap-3 mb-3">
                        <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <h3 className="text-lg font-bold text-secondary leading-tight">
                          {proc?.name}
                        </h3>
                      </div>
                      <p className="text-gray-600 leading-relaxed text-sm pl-8">
                        {proc?.description}
                      </p>
                    </div>
                  </div>

                  {/* Desktop layout - double sided */}
                  <div className="hidden md:flex items-center w-full">
                    {isEven ? (
                      // Left side content
                      <>
                        <div className="w-5/12 pr-8">
                          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:-translate-x-2">
                            <div className="flex items-start gap-3 mb-3">
                              <CheckCircle className="w-6 h-6 text-primary mt-0.5 flex-shrink-0" />
                              <h3 className="text-xl font-bold text-secondary leading-tight">
                                {proc?.name}
                              </h3>
                            </div>
                            <p className="text-gray-600 leading-relaxed text-base pl-9">
                              {proc?.description}
                            </p>
                          </div>
                        </div>

                        {/* Center circle */}
                        <div className="w-2/12 flex justify-center relative z-10">
                          <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <span className="text-white font-bold text-lg">
                              {i + 1}
                            </span>
                          </div>
                        </div>

                        {/* Empty right side */}
                        <div className="w-5/12"></div>
                      </>
                    ) : (
                      // Right side content
                      <>
                        {/* Empty left side */}
                        <div className="w-5/12"></div>

                        {/* Center circle */}
                        <div className="w-2/12 flex justify-center relative z-10">
                          <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <span className="text-white font-bold text-lg">
                              {i + 1}
                            </span>
                          </div>
                        </div>

                        <div className="w-5/12 pl-8">
                          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:translate-x-2">
                            <div className="flex items-start gap-3 mb-3">
                              <CheckCircle className="w-6 h-6 text-primary mt-0.5 flex-shrink-0" />
                              <h3 className="text-xl font-bold text-secondary leading-tight">
                                {proc?.name}
                              </h3>
                            </div>
                            <p className="text-gray-600 leading-relaxed text-base pl-9">
                              {proc?.description}
                            </p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom decoration */}
        <div className="mt-16 flex justify-center">
          <div className="flex space-x-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-full bg-gradient-to-r from-primary to-secondary opacity-60"
                style={{ animationDelay: `${i * 0.2}s` }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default DevProcess
