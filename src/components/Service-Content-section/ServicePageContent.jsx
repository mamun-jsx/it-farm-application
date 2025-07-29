const ServicePageContent = ({ title, descriptions, picture, altText }) => {
  return (
    <section className="my-10 flex flex-col lg:flex-row gap-10 max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 items-center">
      {/* Text Content */}
      <div className="leading-relaxed lg:w-1/2 w-full">
        <h2 className="font-black text-xl md:text-3xl text-secondary mb-5">
          {title}
        </h2>
        <p className="leading-7">{descriptions}</p>
      </div>

      {/* Image/Video Content */}
      <div className="flex justify-center lg:w-1/2 w-full">
        <img
          src={picture}
          alt={altText}
          className="rounded-lg shadow-lg w-full max-w-md md:max-w-full object-cover"
        />
      </div>
    </section>
  );
};

export default ServicePageContent;
