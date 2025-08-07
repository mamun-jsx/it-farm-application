import { useContext, useEffect, useState } from "react";
import { BarChart3, TrendingUp, Users, Target, Zap, Globe } from "lucide-react";
// import InputWithButton from './InputWithButton';
import { useNavigate } from "react-router-dom";
import { InputContext } from "../../appContext/InputContext";

// function InputWithButton() {
//   return (
//     <div className="flex gap-2 max-w-md">
//       <input
//         type="email"
//         placeholder="Enter your email"
//         className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#04622E]"
//       />
//       <button className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-[#035a29] transition-colors">
//         Get Started
//       </button>
//     </div>
//   );
// }

export default function HomeHero() {
  const { inputValue, setInputValue } = useContext(InputContext);
  const navigate = useNavigate();
 const countries = [
   { name: "America", logo: "🇺🇸" },
   { name: "Australia", logo: "🇦🇺" },
   { name: "Canada", logo: "🇨🇦" },
   { name: "Denmark", logo: "🇩🇰" },
  //  { name: "United Kingdom", logo: "🇬🇧" },
   { name: "Germany", logo: "🇩🇪" },
  //  { name: "France", logo: "🇫🇷" },
  //  { name: "India", logo: "🇮🇳" },
  //  { name: "Japan", logo: "🇯🇵" },
  //  { name: "China", logo: "🇨🇳" },
  //  { name: "Brazil", logo: "🇧🇷" },
  //  { name: "South Korea", logo: "🇰🇷" },
   { name: "Italy", logo: "🇮🇹" },
  //  { name: "Netherlands", logo: "🇳🇱" },
   { name: "Sweden", logo: "🇸🇪" },
 ];

  // ! form event trigger
  const handleInputUrl = (e) => {
    e.preventDefault();

    if (inputValue.trim() === "") {
      toast.error("Please enter a URL before continuing.", {
        position: "top-center",
      });
    } else {
      navigate("/contact-us");
    }
  };
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 lg:flex gap-8 my-10 items-center">
      {/* left column - Modern Professional Design */}
      <div className="left flex-1 relative">
        {/* Background decorative elements */}
        <div className="absolute -top-4 -left-4 w-20 h-20 bg-gradient-to-br from-[#04622E]/10 to-transparent rounded-full blur-xl"></div>
        <div className="absolute top-32 -right-8 w-16 h-16 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-lg"></div>

        {/* Content */}
        <div className="relative z-10">
          {/* Badge/Tag */}
          <div
            className={`inline-flex items-center gap-2 bg-gradient-to-r from-[#04622E]/10 to-[#04622E]/5 border border-[#04622E]/20 rounded-full px-4 py-2 mb-6 transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
          >
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <span className="text-primary font-medium text-sm">
              Digital Marketing Excellence
            </span>
          </div>

          {/* Main heading with improved typography */}
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
            style={{ animationDelay: "0.2s" }}
          >
            <h1 className="relative md:text-left text-center mb-8">
              {/* Background text effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#04622E]/5 to-transparent blur-3xl"></div>

              <span className="relative block text-4xl md:text-6xl lg:text-7xl font-black leading-tight">
                <span className="bg-gradient-to-r from-primary to-[#04622E]/80 bg-clip-text text-transparent">
                  RELATIONSHIPS
                </span>
              </span>

              <div className="flex items-center justify-center md:justify-start gap-4 my-2">
                <div className="h-1 w-12 bg-gradient-to-r from-primary to-transparent rounded-full"></div>
                <span className="text-3xl md:text-5xl lg:text-6xl font-black text-gray-800">
                  &
                </span>
                <div className="h-1 w-12 bg-gradient-to-l from-primary to-transparent rounded-full"></div>
              </div>

              <span className="relative block text-4xl md:text-6xl lg:text-7xl font-black leading-tight">
                <span className="bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  RESULTS
                </span>
              </span>
            </h1>
          </div>

          {/* Subtitle */}
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
            style={{ animationDelay: "0.4s" }}
          >
            <p className="text-gray-600 text-lg md:text-xl md:text-left text-center mb-8 max-w-lg leading-relaxed">
              We don't just run campaigns—we build lasting partnerships that
              deliver measurable growth for your business.
            </p>
          </div>

          {/* Modern CTA Section */}
          <form
            onSubmit={handleInputUrl}
            className={`transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
            style={{ animationDelay: "0.6s" }}
          >
            <div className="md:text-left text-center mb-8">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-[#035a29] rounded-2xl blur opacity-20"></div>
                <div className="relative bg-white border border-gray-200 rounded-2xl p-2 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1">
                      <input
                        type=""
                        onChange={(e) => setInputValue(e.target.value)}
                        value={inputValue}
                        placeholder="Enter Your Website URL"
                        className="w-full px-6 py-4 border-0 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#04622E]/20 text-gray-700 placeholder-gray-400 bg-gray-50"
                      />
                    </div>
                    <button className="group px-8 py-4 bg-gradient-to-r from-primary to-[#035a29] text-white rounded-xl hover:shadow-lg transition-all duration-300 font-semibold flex items-center justify-center gap-2 hover:scale-105">
                      Get Free Proposal
                      <svg
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </form>
          {/* <InputWithButton /> */}

          {/* Company logos with modern styling */}
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
            style={{ animationDelay: "0.8s" }}
          >
            <div className="md:text-left text-center">
              <p className="text-sm text-gray-500 mb-4 font-medium">
                "Trusted by Clients Worldwide. Countries We've Worked With"
              </p>
              <div className="relative">
                <div className="flex flex-wrap md:flex-nowrap items-center justify-between">
                  {countries?.map((country, idx) => (
                    <div className="" key={idx}>
                      <h2 className="text-4xl">{country?.logo}</h2>
                      <h1 className="text-[10px]">{country.name}</h1>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* right column - Modern animated elements */}
      <div className="right flex-1 relative h-[400px] sm:h-[500px] md:h-[600px] mt-8 md:mt-0">
        {/* Background gradient circles */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className={`absolute animate-pulse top-4 sm:top-10 right-4 sm:right-10 w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-gradient-to-br from-[#04622E]/20 to-transparent rounded-full transition-all duration-1000 ${
              isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
            }`}
            style={{ animationDelay: "0.2s" }}
          />
          <div
            className={`absolute animate-pulse bottom-16 sm:bottom-20 left-4 sm:left-10 w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full transition-all duration-1000 ${
              isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
            }`}
            style={{ animationDelay: "0.4s" }}
          />
          <div
            className={`absolute animate-pulse top-1/2 left-1/2 w-20 h-20 sm:w-28 sm:h-28 md:w-40 md:h-40 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full transition-all duration-1000 ${
              isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
            }`}
            style={{ animationDelay: "0.6s" }}
          />
        </div>

        {/* Floating marketing elements */}
        <div className="relative h-full">
          {/* Analytics Chart */}
          <div
            className={`absolute top-8 sm:top-12 md:top-16 left-2 sm:left-4 md:left-8 bg-white rounded-xl sm:rounded-2xl shadow-xl p-3 sm:p-4 md:p-6 transition-all duration-1000 hover:scale-105 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
            style={{ animationDelay: "0.3s" }}
          >
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <BarChart3 className="text-primary w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 animate-pulse" />
              <span className="font-semibold text-xs sm:text-sm">
                Analytics
              </span>
            </div>
            <div className="flex gap-1">
              {[40, 65, 45, 80, 60, 90, 75].map((height, i) => (
                <div
                  key={i}
                  className="bg-gradient-to-t from-primary to-[#04622E]/60 rounded-sm animate-pulse"
                  style={{
                    width: "6px",
                    height: `${Math.max(height * 0.6, 20)}px`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Growth Metric */}
          <div
            className={`absolute top-20 sm:top-28 md:top-32 right-2 sm:right-6 md:right-12 bg-white rounded-xl sm:rounded-2xl shadow-xl p-3 sm:p-4 md:p-6 transition-all duration-1000 hover:scale-105 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
            style={{ animationDelay: "0.5s" }}
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <TrendingUp className="text-primary w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 animate-pulse" />
              <div>
                <div className="text-lg sm:text-xl md:text-2xl font-bold text-primary">
                  +247%
                </div>
                <div className="text-xs sm:text-sm text-gray-600">Growth</div>
              </div>
            </div>
          </div>

          {/* Users/Audience */}
          <div
            className={`absolute top-48 sm:top-64 md:top-80 left-4 sm:left-8 md:left-16 bg-white rounded-xl sm:rounded-2xl shadow-xl p-3 sm:p-4 md:p-6 transition-all duration-1000 hover:scale-105 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
            style={{ animationDelay: "0.7s" }}
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <Users className="text-blue-500 w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 animate-pulse" />
              <div>
                <div className="text-lg sm:text-xl md:text-2xl font-bold">
                  50K+
                </div>
                <div className="text-xs sm:text-sm text-gray-600">Audience</div>
              </div>
            </div>
          </div>

          {/* Target/ROI */}
          <div
            className={`absolute bottom-20 sm:bottom-28 md:bottom-32 right-2 sm:right-4 md:right-8 bg-white rounded-xl sm:rounded-2xl shadow-xl p-3 sm:p-4 md:p-6 transition-all duration-1000 hover:scale-105 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
            style={{ animationDelay: "0.9s" }}
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <Target className="text-red-500 w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 animate-pulse" />
              <div>
                <div className="text-lg sm:text-xl md:text-2xl font-bold">
                  300%
                </div>
                <div className="text-xs sm:text-sm text-gray-600">ROI</div>
              </div>
            </div>
          </div>

          {/* Digital Reach */}
          <div
            className={`absolute bottom-8 sm:bottom-12 md:bottom-16 left-1 sm:left-2 md:left-4 bg-white rounded-xl sm:rounded-2xl shadow-xl p-3 sm:p-4 md:p-6 transition-all duration-1000 hover:scale-105 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
            style={{ animationDelay: "1.1s" }}
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <Globe className="text-purple-500 w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 animate-pulse" />
              <div>
                <div className="text-lg sm:text-xl md:text-2xl font-bold">
                  Global
                </div>
                <div className="text-xs sm:text-sm text-gray-600">Reach</div>
              </div>
            </div>
          </div>

          {/* Performance Lightning - Center element */}
          <div
            className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-primary to-[#035a29] rounded-full p-4 sm:p-6 md:p-8 shadow-2xl transition-all duration-1000 hover:scale-110 ${
              isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"
            }`}
            style={{ animationDelay: "0.8s" }}
          >
            <Zap className="text-white w-6 h-6 sm:w-8 sm:h-8 md:w-12 md:h-12 animate-pulse" />
          </div>

          {/* Connecting lines/dots - Hidden on very small screens */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none hidden sm:block">
            <defs>
              <linearGradient
                id="lineGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#04622E" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#04622E" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            {isVisible && (
              <>
                <line
                  x1="25%"
                  y1="30%"
                  x2="75%"
                  y2="45%"
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  className="animate-pulse"
                />
                <line
                  x1="70%"
                  y1="60%"
                  x2="30%"
                  y2="75%"
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  className="animate-pulse"
                />
                <circle
                  cx="50%"
                  cy="50%"
                  r="3"
                  fill="#04622E"
                  className="animate-ping"
                />
              </>
            )}
          </svg>
        </div>
      </div>
    </section>
  );
}
