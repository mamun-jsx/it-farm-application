import React, { useEffect, useState } from "react";
// import GraphicsCard from './GraphicsCard'
import WebDevCard from "../../components/Service-Card/ServiceCard";
import ServiceHero from "../../components/Service-Hero-Section/ServiceHero";
import ServicePageContent from "../../components/Service-Content-section/ServicePageContent";
import WhyChooseService from "../../components/Why-Choose-Service/WhyChooseService";
import DevService from "../../components/Dev-Service-section/DevService";
import DevProcess from "../../components/Dev-Process-section/DevProcess";
import LoadingScreen from "../../components/Loading-Animation/LoadingScreen";
import { assets } from "../../assets/assets";
import EmailCollect from "../../components/Call-TO-Action/EmailCollect";
import ReadyTOBuild from "../../components/Ready-To-Build-section/ReadyTOBuild";

import { graphics_design } from "../../assets/All-Json-Apis/Services-Apis/Graphics_Design_service.js";
import { graphics_design_page } from "../../assets/All-Json-Apis/Page-Content-Apis/Graphics-Design-Page/graphics_design_page.js";
import FAQ from "../../components/FAQ/FAQ.jsx";

const GraphicDesign = () => {
  const [graphicsData, setGraphicsData] = useState([]);

  const [graphicsPageContent, setGraphicsPageContent] = useState(null);

  useEffect(() => {
    // render all graphics design page content
    setGraphicsPageContent(graphics_design_page);
  }, []);

  useEffect(() => {
    //render all graphics design sub-category
    setGraphicsData(graphics_design);
  }, []);
  if (graphicsPageContent === null) {
    return <LoadingScreen />;
  }
  return (
    <section>
      <ServiceHero
        headLine={"Graphic Design Services"}
        subHeadLine={"Creative Visuals That Make Your Brand Unforgettable"}
      />
      <main className="max-w-7xl w-11/12 mx-auto">
        {/* 1st section -- */}
        <ServicePageContent
          title={graphicsPageContent?.title}
          altText={"client-images"}
          descriptions={graphicsPageContent?.companyDescription}
          picture={assets?.TeamImg1}
        />
        {/* second section  */}
        <WhyChooseService
          title={graphicsPageContent?.whyMatters}
          subTitle={graphicsPageContent?.shortDescription}
          picture={assets?.clientVideo}
          altText={"normal-text"}
          whyChoose={graphicsPageContent?.WWOffer}
          extraSubTitle={graphicsPageContent?.subTitle}
        />
        {/* 3rd section */}
        <DevService
          title={"Web Development Related All Services down Below"}
          devService={graphicsPageContent?.serviceIncludes}
          picture={assets?.clientVideo}
          altText={""}
          subTitle={graphicsPageContent?.serviceTitle}
        />

        {/* Forth Section */}
        <DevProcess
          title={graphicsPageContent?.processSubTitle}
          picture={assets.clientVideo}
          altText={"alt"}
          process={graphicsPageContent?.devProcess}
        />
        <div className="w-11/12 my-10 mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {graphicsData.map((item) => (
            <WebDevCard item={item} basePath="graphic-design" key={item.id} />
          ))}
        </div>
      </main>
      <ReadyTOBuild
        title={"📞 Ready to Elevate Your Brand with Expert Graphic Design?"}
        description={
          "Partner with Zaker IT Solutions for creative, high-impact graphic design solutions."
        }
        subTitle={"✅ Contact us today for a FREE graphic design consultation!"}
      />
      <FAQ FAQ={graphicsPageContent?.FAQ} />
      <EmailCollect />
    </section>
  );
};

export default GraphicDesign;
