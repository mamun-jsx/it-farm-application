import { assets } from "../../assets/assets";

export default function RelationshipsResultsSection() {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 flex flex-col lg:flex-row gap-10 items-center">
        {/* Left Content */}
        <div className="lg:w-1/2 space-y-6">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-800 leading-snug">
            We’re All About <br />
            <span className="text-green-700">Relationships and Results</span>
          </h2>
          <p className="text-gray-700 text-base leading-relaxed">
            Our team is a tight-knit squad of developers, designers, marketers,
            and thinkers who live and
            <span className="text-green-700 font-medium">
              breathe tech. From startups to enterprise, from Bangladesh to
              beyond—we help brands scale
            </span>{" "}
            smarter, faster, and stronger.
          </p>
          <p className="text-gray-700 text-base leading-relaxed">
            Whether you're launching a product, growing a business, or just
            starting out—we bring the
            <span className="font-semibold text-gray-900">
              strategy, code, and creative firepower to make it happen. No
              fluff. Just results.
            </span>{" "}

          </p>

        </div>

        {/* Right Video/Image */}
        <div className="lg:w-1/2 rounded-2xl overflow-hidden shadow-md">
          <div className="relative">
            <img
              src={'https://res.cloudinary.com/domsvgz4h/image/upload/v1754456877/About_Us_taxzxp.jpg'} // Replace with your image path or dynamic asset
              alt="Team video thumbnail"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
      {/* Buttons */}
      {/* <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
        <button className="bg-[#04622E] text-white font-bold px-6 py-3 rounded-full  transition">
          OUR PORTFOLIO
        </button>
        <button className="border-2 border-[#04622E] text-black font-bold px-6 py-3 rounded-full  transition">
          CLIENT SUCCESS STORIES
        </button>
      </div> */}
    </section>
  );
}
