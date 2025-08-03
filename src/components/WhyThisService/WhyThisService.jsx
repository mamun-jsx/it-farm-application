import { CheckCircle2 } from "lucide-react"

export default function WhyThisService({
  title,
  subTitle,
  whyChoose = [],
  picture,
  altText,
  extraSubTitle,
  className,
}) {
  return (
    <section
      className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24"
      aria-labelledby="why-choose-title"
    >
      <div
        className={`flex flex-col items-center gap-12 lg:gap-20`}
      >
        {/* Header Content */}
        <div className={`leading-relaxed flex flex-col lg:flex-row ${className} items-center gap-8 lg:gap-12`}>
          {/* Content */}
          <div className="lg:w-1/2 w-full">
            <h2
              id="why-choose-title"
              className="font-black text-xl md:text-3xl text-secondary mb-5"
            >
              {title}
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-6 md:mb-8">
              {subTitle}
            </p>
            {extraSubTitle && (
              <p
                className="text-foreground text-base md:text-lg font-medium leading-relaxed"
                dangerouslySetInnerHTML={{ __html: extraSubTitle }}
              />
            )}
          </div>
          {/* Image Div */}
          <div className="flex justify-center lg:w-1/2 w-full">
            <img
              src={picture}
              alt={altText}
              className="rounded-lg w-full max-w-md md:max-w-full object-cover"
            />
          </div>
        </div>

        {/* Why Choose Grid */}
        {whyChoose.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            {whyChoose.map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="flex flex-col items-start p-8 bg-background border border-border rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 h-full"
              >
                <CheckCircle2
                  className="text-primary flex-shrink-0 h-10 w-10 mb-4"
                  aria-hidden="true"
                />
                <p
                  className="text-foreground text-lg leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: item }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
