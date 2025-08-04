import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";

export default function MarketingApproach() {
  return (
    <section className="py-12">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 text-center space-y-10">
        <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
          We are a next-gen IT agency built for the bold, the visionary, and the
          digital-first. At <span className="text-md text-green-900 font-extrabold uppercase">zaker-it-solutions</span> we don’t just build websites,
          apps, or designs—we build experiences that solve problems and spark
          growth.
        </p>

        {/* Three-Column Feature Icons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {/* Optimize */}
          <div>
            <img
              src={assets.OptimizeIcon}
              alt="Optimize"
              className="mx-auto mb-4 w-24 h-24 rounded-full"
            />
            <h4 className="text-xl font-bold text-gray-800">OPTIMIZE</h4>
            <p className="text-gray-600">Marketing Processes</p>
          </div>

          {/* Generate */}
          <div>
            <img
              src={assets.GenerateIcon}
              alt="Generate"
              className="mx-auto mb-4 w-24 h-24 rounded-full"
            />
            <h4 className="text-xl font-bold text-gray-800">GENERATE</h4>
            <p className="text-gray-600">Targeted Results</p>
          </div>

          {/* Grow */}
          <div>
            <img
              src={assets.GrowIcon}
              alt="Grow"
              className="mx-auto mb-4 w-24 h-24 rounded-full"
            />
            <h4 className="text-xl font-bold text-gray-800">GROW</h4>
            <p className="text-gray-600">Your Brand Online</p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
          <Link
            to="/"
            onClick={() => scrollTo(0, 0)}
            className="bg-[#04622E] text-white font-semibold px-6 py-3 rounded-full hover:bg-black  transition"
          >
            STRATEGY-FIRST AGENCY
          </Link>
          <Link
            to="/contact-us"
            onClick={() => scrollTo(0, 0)}
            className="border-2 border-[#04622E] text-[#04622E] font-semibold px-6 py-3 rounded-full hover:bg-black hover:text-white hover:border-black transition"
          >
            GET MY FREE PROPOSAL
          </Link>
        </div>
      </div>
    </section>
  );
}
