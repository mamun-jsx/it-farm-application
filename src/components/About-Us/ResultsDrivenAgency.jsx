export default function ResultsDrivenAgency() {
  const services = [
    {
      icon: "📢",
      title: "Digital Marketing",
      description:
        "Gain complete control of your digital real estate with holistic online marketing services tailored to your brand",
    },
    {
      icon: "🔍",
      title: "Search Engine Optimization (SEO)",
      description:
        "Get white-hat SEO solutions that improve your organic search rankings and increase brand recognition.",
    },
    {
      icon: "💰",
      title: "Pay-Per-Click (PPC) Marketing",
      description:
        "Position your brand in front of the right people at the right time and platform with a targeted paid ads campaign.",
    },
    {
      icon: "🌐",
      title: "Web Design and Development",
      description:
        "Improve your website accessibility and attract lifetime clients to your business.",
    },
    {
      icon: "👍",
      title: "Social Media Marketing",
      description:
        "Bring your brand closer to your target audience and gain better customer engagement with social media marketing.",
    },
    {
      icon: "⭐",
      title: "Online Reputation Management",
      description:
        "What does your reputation say about your brand? Build and maintain your desired brand image to attract more business.",
    },
    {
      icon: "🛒",
      title: "eCommerce Marketing",
      description:
        "Facilitate a smooth buying process for your customers and reduce operational costs with strategic eCommerce marketing solutions.",
    },
    {
      icon: "📦",
      title: "Amazon Marketing",
      description:
        "We help you optimize your Amazon product listings and improve your pricing strategy to increase your Amazon sales.",
    },
  ];

  return (
    <section className="w-full py-12 md:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-black text-stone-700 mb-5">
            📍Our Mission and 🌍 Our Vision
          </h2>
          <p className="text-base text-stone-600 max-w-4xl mx-auto leading-relaxed">
            To empower businesses with smart, affordable, and future-proof
            technology. And To be the go-to digital force for innovation-led
            transformation—locally and globally.
          </p>
          <h2 className="my-2 text-black font-semibold">
            💡 What Makes Us Different?
          </h2>
          <ul className="flex flex-wrap md:flex-nowrap gap-1">
            <li>💻 Custom-built tech solutions</li>
            <li>🚀 Scalable strategies that grow with you</li>
            <li>🧠 AI-driven innovation</li>
            <li>⏱️ Lightning-fast delivery</li>
            <li>🔐 Total transparency & security</li>
          </ul>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12">
          {services.map((service, index) => (
            <div key={index} className="text-center">
              {/* Icon */}
              <div>
                <div className="text-2xl md:text-3xl text-white"></div>
              </div>

              {/* Title */}
              <h3 className="text-lg  md:text-xl font-black text-[#04622E] mb-3 md:mb-4 text-left">
                <span className="border-1 mr-2 border-black rounded-full p-1">
                  {" "}
                  {service.icon}{" "}
                </span>
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-sm md:text-base text-gray-600 leading-relaxed text-left">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
