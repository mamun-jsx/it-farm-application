import React, { useEffect, useState } from "react";
import WebDevCard from "../../components/Service-Card/ServiceCard";
import ServiceHero from "../../components/Service-Hero-Section/ServiceHero";
import LoadingScreen from "../../components/Loading-Animation/LoadingScreen";
import ServicePageContent from "../../components/Service-Content-section/ServicePageContent";
import { assets } from "../../assets/assets";
import WhyChooseService from "../../components/Why-Choose-Service/WhyChooseService";
import DevService from "../../components/Dev-Service-section/DevService";
import DevProcess from "../../components/Dev-Process-section/DevProcess";
import EmailCollect from "../../components/Call-TO-Action/EmailCollect";
import ReadyTOBuild from "../../components/Ready-To-Build-section/ReadyTOBuild";
import { web_dev_page } from "../../assets/All-Json-Apis/Page-Content-Apis/Web-Development-Page/web_development_page";
import { web_development } from "../../assets/All-Json-Apis/Services-Apis/Web_Development_service";
import FAQ from "../../components/FAQ/FAQ";

// component function
const WebDevelopment = () => {
  const [webDevData, setWebDevData] = useState(null);
  const [webDevContent, setWeDevContent] = useState(null);

  // render web-development pages content
  useEffect(() => {
    setWeDevContent(web_dev_page);
  }, []);

  useEffect(() => {
    // render all sub- category
    setWebDevData(web_development);
  }, []);
  if (webDevContent === null) {
    return <LoadingScreen />;
  }
  if (webDevData === null) {
    return <LoadingScreen />;
  }
  return (
    <section>
      <ServiceHero
        headLine={"Web Development Services"}
        subHeadLine={"Built to Impress. Engineered to Convert."}
      />

      <main>
        {/* 1st section -- */}
        <ServicePageContent
          title={webDevContent?.title}
          altText={"client-images"}
          descriptions={webDevContent?.companyDescription}
          picture={"https://i.ibb.co/sd5yXkcx/Web-Develpment-Banner.jpg"}
        />
        {/* second section  */}
        <WhyChooseService
          title={webDevContent?.whyMatters}
          subTitle={webDevContent?.shortDescription}
          picture={
            "https://i.ibb.co/0jLndL1J/Web-Development-Illustration-1.png"
          }
          altText={"normal-text"}
          whyChoose={webDevContent?.WWOffer}
          extraSubTitle={webDevContent?.subTitle}
          className={"lg:flex-row-reverse"}
        />
        {/* 3rd section */}
        <DevService
          title={"Our Web Development Related All Services down Below"}
          devService={webDevContent?.serviceIncludes}
          picture={assets?.clientVideo}
          altText={""}
          subTitle={webDevContent?.serviceTitle}
        />

        {/* Forth Section */}
        <DevProcess
          title={webDevContent?.processSubTitle}
          picture={assets.clientVideo}
          altText={"alt"}
          process={webDevContent?.devProcess}
        />
        {/* web development related all Sub-Categories Card  */}
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {webDevData.map((item) => (
            <WebDevCard item={item} key={item.id} />
          ))}
        </div>
        <FAQ FAQ={webDevContent?.FAQ} />
      </main>

      <ReadyTOBuild
        title={"Ready to Build Something Powerful?"}
        description={
          "Let’s turn your vision into a high-performing website that works around the clock for your business."
        }
        email={"info@zakeritsolutions.com"}
        address={"Based in Bangladesh, serving clients globally"}
        url={"https://zakeritsolutions.com"}
        subTitle={"Get in touch for a free consultation and website audit."}
      />
      {/* email collection component */}
      <EmailCollect />
    </section>
  );
};

export default WebDevelopment;
