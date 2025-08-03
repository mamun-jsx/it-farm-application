import React, { useEffect, useState } from "react";
import { useMatch, useParams } from "react-router-dom";

import LoadingScreen from "../../components/Loading-Animation/LoadingScreen";
import ServiceHero from "../../components/Service-Hero-Section/ServiceHero";
import WhyChooseService from "../../components/Why-Choose-Service/WhyChooseService";
import { assets } from "../../assets/assets";
import DevService from "../../components/Dev-Service-section/DevService";
import DevProcess from "../../components/Dev-Process-section/DevProcess";
import EmailCollect from "../../components/Call-TO-Action/EmailCollect";
import { digital_marketing } from "../../assets/All-Json-Apis/Services-Apis/Digital_Marketing_service";
import SeoTwoSection from "../../components/SEO-TWO-Section/SeoTwoSection";
import IndustriesWeServe from "../../components/Industries-We-Serve/IndustriesWeServe";

const DigitalMarketingService = () => {
  const { id } = useParams();
  const [serviceItem, setServiceItem] = useState(null);
  const isSeoRoute = useMatch("/digital-marketing/seo");
  useEffect(() => {
    //! Find the service that matches the id
    const foundService = digital_marketing.find(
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
      <WhyChooseService
        subTitle={serviceItem?.whyChoose}
        title={serviceItem?.choseThisService}
        picture={serviceItem?.image}
        altText={serviceItem?.altText}
        whyChoose={serviceItem?.benefits}
        extraSubTitle={serviceItem?.benefitsT}
      />
      <DevService
        title={serviceItem?.title}
        devService={serviceItem?.devService}
        picture={assets.clientVideo}
        altText={"client-video"}
      />
      <div className={`${!isSeoRoute ? "hidden" : "block"}`}>
        <SeoTwoSection />
      </div>
      <DevProcess
        title={serviceItem?.processSubTitle}
        process={serviceItem?.devProcess}
        picture={assets?.clientVideo}
        altText={"client-video"}
      />

      <IndustriesWeServe items={serviceItem?.industryWeServ} />
      <EmailCollect />
    </section>
  );
};

export default DigitalMarketingService;
