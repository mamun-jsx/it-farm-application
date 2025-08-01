import { CheckCircle2 } from "lucide-react"
import { Card, CardContent } from "../ui/card";

export default function WhyThisService({
  title,
  subTitle,
  whyChoose = [],
  extraSubTitle,
  className,
}) {
  return (
    <section
      className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24"
      aria-labelledby="why-choose-title"
    >
      <div
        className={`flex flex-col ${className} items-center gap-12 lg:gap-20`}
      >
        {/* Header Content */}
        <div className="leading-relaxed w-full text-center max-w-4xl">
          <h2
            id="why-choose-title"
            className="font-extrabold text-4xl md:text-5xl lg:text-6xl text-foreground mb-4 md:mb-6 tracking-tight"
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
