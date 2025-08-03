import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import LoadingScreen from "../../components/Loading-Animation/LoadingScreen";
import ServiceHero from "../../components/Service-Hero-Section/ServiceHero";
import WhyChooseService from "../../components/Why-Choose-Service/WhyChooseService";
import { assets } from "../../assets/assets";
import DevService from "../../components/Dev-Service-section/DevService";
import DevProcess from "../../components/Dev-Process-section/DevProcess";
import EmailCollect from "../../components/Call-TO-Action/EmailCollect";
import ReadyTOBuild from "../../components/Ready-To-Build-section/ReadyTOBuild";
import { graphics_design } from "../../assets/All-Json-Apis/Services-Apis/Graphics_Design_service";
import IndustriesWeServe from "../../components/Industries-We-Serve/IndustriesWeServe";

const GraphicService = () => {
  const { id } = useParams();

  const [serviceItem, setServiceItem] = useState(null);
  console.log("this is the id of content service item -> ", serviceItem);
  useEffect(() => {
    //! Find the service that matches the id
    const foundService = graphics_design.find(
      (item) => String(item.id) === String(id)
    );
    setServiceItem(foundService);
  }, [id]);

  // Show loading state
  if (serviceItem === null) {
    return <LoadingScreen />;
  }

  // If no service is found
  if (!serviceItem) {
    return (
      <div className="text-center text-red-500 mt-10">
        No service found with ID: {id}
      </div>
    );
  }

  return (
    <section>
      <ServiceHero
        headLine={serviceItem.title}
        subHeadLine={serviceItem.headline}
      />

      {/*  */}
      <WhyChooseService
        title={serviceItem?.whyChooseTitle}
        subTitle={serviceItem?.whyChooseSubHeading}
        picture={serviceItem?.image}
        altText={serviceItem?.altText}
        whyChoose={serviceItem.whyChoose}
      />

      <DevService
        title={serviceItem?.title}
        devService={serviceItem?.devService}
        picture={assets.MarketingImg}
        altText={"dev-services"}
      />
      <DevProcess
        title={serviceItem?.processTitle}
        picture={assets.TeamImg1}
        altText={"alternative text"}
        process={serviceItem?.devProcess}
      />
      <br />
      <ReadyTOBuild
        title={"📞 Ready to Elevate Your Brand with Expert Graphic Design?"}
        description={
          "Partner with Zaker IT Solutions for creative, high-impact graphic design solutions."
        }
        subTitle={
          "Partner with Zaker IT Solutions for creative, high-impact graphic design solutions."
        }
      />
      <IndustriesWeServe items={serviceItem?.industryWeServ} />
      <EmailCollect />
    </section>
  );
};

export default GraphicService;
