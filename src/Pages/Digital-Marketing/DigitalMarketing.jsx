import React, { useEffect, useState } from "react";
import ServiceCard from "../../components/Service-Card/ServiceCard";
import ServiceHero from "../../components/Service-Hero-Section/ServiceHero";
import DevService from "../../components/Dev-Service-section/DevService";
import DevProcess from "../../components/Dev-Process-section/DevProcess";
import LoadingScreen from "../../components/Loading-Animation/LoadingScreen";
import { assets } from "../../assets/assets";
import EmailCollect from "../../components/Call-TO-Action/EmailCollect";
import ReadyTOBuild from "../../components/Ready-To-Build-section/ReadyTOBuild";
import { digital_marketing } from "../../assets/All-Json-Apis/Services-Apis/Digital_Marketing_service";
import { digital_marketing_page } from "../../assets/All-Json-Apis/Page-Content-Apis/Digital-Marketing-page/digital_marketing";
import FAQ from "../../components/FAQ/FAQ";
import WhyThisService from "../../components/WhyThisService/WhyThisService";
const DigitalMarketing = () => {
  const [digitalMarketing, setDigitalMarketing] = useState([]);
  const [digitalMarketingPage, setDigitalMarketingPage] = useState(null);
  useEffect(() => {
    setDigitalMarketingPage(digital_marketing_page);
  }, []);
  useEffect(() => {
    //!render all sub-category
    setDigitalMarketing(digital_marketing);
  }, []);

  if (digitalMarketingPage === null) {
    return <LoadingScreen />;
  }
  return (
    <section>
      <ServiceHero
        headLine={"Digital Marketing Services"}
        subHeadLine={
          "Amplify Your Brand, Reach More Customers, Drive Real Results"
        }
      />
      <main>
        {/* second section  */}
        <WhyThisService
          title={digitalMarketingPage?.whyMatters}
          subTitle={digitalMarketingPage?.shortDescription}
          whyChoose={digitalMarketingPage?.WWOffer}
          extraSubTitle={digitalMarketingPage?.subTitle}
          picture={
            "https://i.ibb.co/RtPC3pG/Digtal-Marketing.png"
          }
          altText={"normal-text"}
        />
        {/* 3rd section */}
        <DevService
          title={"Digital Marketing Related All Services down Below"}
          devService={digitalMarketingPage?.serviceIncludes}
          picture={assets?.clientVideo}
          altText={""}
          subTitle={digitalMarketingPage?.serviceTitle}
        />

        {/* Forth Section */}
        <DevProcess
          title={digitalMarketingPage?.processSubTitle}
          picture={assets.clientVideo}
          altText={"alt"}
          process={digitalMarketingPage?.devProcess}
        />
        {/* service card options  */}
        <div className="w-11/12 mt-5 mx-auto  grid grid-cols-1 md:grid-cols-3 my-10 gap-6">
          {digitalMarketing?.map((item) => (
            <ServiceCard
              item={item}
              basePath="digital-marketing"
              key={item?.id}
            />
          ))}
        </div>
      </main>
      <ReadyTOBuild
        title={"📞 Ready to Elevate Your Digital Marketing?"}
        subTitle={
          "Partner with Zaker IT Solutions to unlock your brand’s full potential online."
        }
        description={
          "✅ Schedule your FREE digital marketing consultation today!"
        }
      />
      <FAQ FAQ={digitalMarketingPage?.FAQ} />
      <EmailCollect />
    </section>
  );
};

export default DigitalMarketing;
