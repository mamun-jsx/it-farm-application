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
            We're a Results-Driven Digital Marketing Agency
          </h2>
          <p className="text-base text-stone-600 max-w-4xl mx-auto leading-relaxed">
            At <span className="text-[#04622E] font-medium">Thrive</span>, we
            take a strategy-first approach to show you real results. Our digital
            marketing team goes above and beyond to ensure our web marketing
            campaigns do not just drum up new business for our clients but also
            support sustainable success.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12">
          {services.map((service, index) => (
            <div key={index} className="text-center">
              {/* Icon */}
              <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 md:mb-6 bg-gray-200/50 rounded-md flex items-center justify-center">
                <div className="text-2xl md:text-3xl text-white">
                  {service.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg md:text-xl font-black text-[#04622E] mb-3 md:mb-4 underline decoration-lime-700/80 decoration-2 underline-offset-2 hover:text-lime-700/90 transition-colors cursor-pointer">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
