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
      className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 mt-10 md:mt-20"
      aria-labelledby="why-choose-title"
    >
      <div
        className={`flex flex-col lg:flex-row ${className} items-center gap-8 lg:gap-12`}
      >
        {/* Content Section */}
        <div className="leading-relaxed lg:w-1/2 w-full">
          <h2
            id="why-choose-title"
            className="font-black text-[17px] md:text-2xl lg:text-3xl text-secondary mb-4 md:mb-6"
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
        <div className="flex justify-center lg:w-1/2 mx-auto w-full">
          <img
            src={picture}
            alt={altText}
            className="rounded-lg w-full max-w-md md:max-w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseService;
