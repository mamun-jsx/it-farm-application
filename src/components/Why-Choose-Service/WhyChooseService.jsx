const WhyChooseService = ({
  title,
  subTitle,
  picture,
  altText,
  whyChoose = [],
  extraSubTitle,
  className,
}) => {
  return (
    <section
      className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 my-10"
      aria-labelledby="why-choose-title"
    >
      <div className={`flex flex-col lg:flex-row ${className} items-center gap-8 lg:gap-12`}>
        {/* Content Section */}
        <div className="flex-1 text-center lg:text-left">
          <h2
            id="why-choose-title"
            className="font-black text-xl md:text-2xl lg:text-3xl text-secondary mb-4 md:mb-6"
          >
            {title}
          </h2>

          <p className="text-gray-800 text-base md:text-lg leading-relaxed mb-4">
            {subTitle}
          </p>

          {extraSubTitle && (
            <p className="text-gray-700 font-medium mb-4 md:mb-6">
              {extraSubTitle}
            </p>
          )}

          {whyChoose.length > 0 && (
            <ul className="space-y-2 text-left" role="list">
              {whyChoose.map((item, index) => (
                <li
                  key={`${item}-${index}`}
                  className="flex items-start gap-2 text-gray-800"
                >
                  <span
                    className="text-green-600 flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    ✅
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Image Section */}
        <div className="flex-shrink-0 w-full max-w-[400px] lg:max-w-[450px]">
          <div className="relative aspect-square w-full">
            <img
              src={picture || "/placeholder.svg"}
              alt={altText}
              fill
              className="object-cover rounded-lg shadow-md"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 450px"
              priority={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseService;
