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
            Established in 2005, Thrive is committed to helping{" "}
            <span className="text-green-700 font-medium">
              businesses across industries
            </span>{" "}
            augment their marketing efforts and gain a competitive edge through
            comprehensive digital marketing solutions.
          </p>
          <p className="text-gray-700 text-base leading-relaxed">
            What started as a one-man shop has blossomed into a full-service
            digital marketing agency that serves thousands of companies
            worldwide. Today, we have{" "}
            <span className="font-semibold text-gray-900">
              thousands of active clients
            </span>{" "}
            from the United States, Canada and the U.K., among others, who have
            entrusted their digital success to our team. We work with businesses
            of all sizes – from startups to large franchises – in most
            industries and niches.
          </p>
          <p className="text-gray-700 text-base leading-relaxed">
            As we grow, we continue to improve our processes and invest in
            state-of-the-art tools and resources to provide our digital
            marketing partners with top-notch services.
          </p>
        </div>

        {/* Right Video/Image */}
        <div className="lg:w-1/2 rounded-2xl overflow-hidden shadow-md">
          <div className="relative">
            <img
              src={assets.Relationships} // Replace with your image path or dynamic asset
              alt="Team video thumbnail"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
        <button className="bg-orange-600 text-white font-bold px-6 py-3 rounded-full hover:bg-orange-700 transition">
          OUR PORTFOLIO
        </button>
        <button className="border-2 border-orange-600 text-orange-600 font-bold px-6 py-3 rounded-full hover:bg-orange-50 transition">
          CLIENT SUCCESS STORIES
        </button>
      </div>
    </section>
  );
}
