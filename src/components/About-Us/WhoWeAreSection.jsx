import { assets } from "../../assets/assets";
import MarketingApproach from "./MarketingApproach";

export default function WhoWeAreSection() {
  return (
    <section className="py-8">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 space-y-5">
        {/* Top Two-Column Layout */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left Side - Green Background Block */}
          <div className="bg-[#04622E] rounded-2xl p-8 md:p-12 flex flex-col justify-center md:w-1/3">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6">
              Who We Are
            </h2>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Turning ideas into innovation. Tech isn’t just what we do—it’s who
              we are.
            </p>
          </div>

          {/* Right Side - Large Team Photo */}
          <div className="md:w-2/3 overflow-hidden rounded-2xl">
            <img
              src={assets.TeamImg1}
              alt="Our team - large group photo"
              className="w-full h-full object-cover object-center rounded-2xl"
            />
          </div>
        </div>

        {/* Bottom Single Merged Image */}
        <div className="overflow-hidden rounded-2xl">
          <img
            src={assets.TeamImg2}
            alt="Team collage"
            className="w-full h-auto object-cover"
          />
        </div>
        <MarketingApproach />
      </div>
    </section>
  );
}
