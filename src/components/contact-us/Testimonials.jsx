import { Building2, Cpu } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="lg:px-36 md:px-12 px-4 py-10 container mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-[#04622E]">
        Join Our Success Stories
      </h2>

      <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
        {/* First Testimonial */}
        <div className="bg-gray-100 p-8 rounded-lg">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-[#04622E] rounded-full flex items-center justify-center">
              <Building2 className="w-8 h-8 text-white" />
            </div>
          </div>

          <blockquote className="text-gray-700 italic text-center mb-6 leading-relaxed">
            "What Zaker-It-Solution does is they bring a depth of knowledge to
            our account. They have a team that is very deep in each of the
            digital services. When you have some concerns or an issue you need
            to address, there are multiple people who can come to the table to
            address the concerns from their knowledge base versus another agency
            that would just give you one or two people. The level of knowledge
            of the account management team is superior. Their ability to bring
            innovative ideas to use, they think outside of the box and they are
            always planning ahead. They fit their talent perfectly with our
            account."
          </blockquote>

          <div className="text-center">
            <cite className="text-[#04622E] font-semibold not-italic border-b border-[#04622E]">
              Multi-Location Property Restoration Company
            </cite>
          </div>
        </div>

        {/* Second Testimonial */}
        <div className="bg-gray-100 p-8 rounded-lg">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-[#04622E] rounded-full flex items-center justify-center">
              <Cpu className="w-8 h-8 text-white" />
            </div>
          </div>

          <blockquote className="text-gray-700 italic text-center mb-6 leading-relaxed">
            "We realized almost immediate search engine and web traffic gains
            through our work with Zaker-It-Solution. They worked closely to keep us
            apprised of the many and varied metrics we track. We have been
            pleased with the behind-the-scenes work which Zaker-It-Solution drove through
            link building and keyword optimization and their expertise in
            advising us of related web improvements. We are impressed with the
            sustained improvements that our continued work with Zaker-It-Solution yields
            and look forward to further growth and expansion of our SEO and PPC
            programs."
          </blockquote>

          <div className="text-center">
            <cite className="text-[#04622E] font-semibold not-italic border-b border-[#04622E]">
              Technology Manufacturer
            </cite>
          </div>
        </div>
      </div>
    </section>
  );
}
