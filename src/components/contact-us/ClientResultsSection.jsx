import { assets } from "../../assets/assets";

export default function ClientResultsSection() {
  const results = [
    {
      percentage: "+218%",
      metric: "eCommerce Orders",
      businessType: "HVAC AND EMS SUPPLIER",
      image: assets.SUPPLIER,
    },
    {
      percentage: "+343.2%",
      metric: "Conversion Rate",
      businessType: "PRIVATE WOUND CARE CLINIC",
      image: assets.care,
    },
    {
      percentage: "+295.69%",
      metric: "Top 5 Keyword Rankings",
      businessType: "MULTI-LOCATION RESTORATION AND RECONSTRUCTION FIRM",
      image: assets.RECONSTRUCTION,
    },
  ];

  return (
    <section className="lg:px-36 md:px-12 px-4 py-10">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-12">
          Our Clients <strong className="text-primary"> Get Results</strong>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {results.map((result, index) => (
            <div
              key={index}
              className="bg-[#E6D55A] rounded-lg overflow-hidden shadow-lg"
            >
              <div className="relative h-64 md:h-72">
                <img
                  src={result.image || "/placeholder.svg"}
                  alt={`${result.businessType} professional at work`}
                  className="object-cover w-full h-full"
                />
                {/* <div className="absolute inset-0 bg-black bg-opacity-20" /> */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4">
                  <div className="text-5xl md:text-6xl lg:text-7xl font-bold mb-2">
                    {result.percentage}
                  </div>
                  <div className="text-lg md:text-xl font-medium">
                    {result.metric}
                  </div>
                </div>
              </div>

              <div className="p-6 text-center">
                <h3 className="text-[#8B9F5E] underline font-bold text-sm md:text-base tracking-wide">
                  {result.businessType}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
