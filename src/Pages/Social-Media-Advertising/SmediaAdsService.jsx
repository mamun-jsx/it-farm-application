import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import LoadingScreen from "../../components/Loading-Animation/LoadingScreen";
import ServiceHero from "../../components/Service-Hero-Section/ServiceHero";
import DevProcess from "../../components/Dev-Process-section/DevProcess";
import DevService from "../../components/Dev-Service-section/DevService";
import WhyChooseService from "../../components/Why-Choose-Service/WhyChooseService";
import { assets } from "../../assets/assets";
import EmailCollect from "../../components/Call-TO-Action/EmailCollect";
import { social_media_ads } from "../../assets/All-Json-Apis/Services-Apis/Social_Media_Ads_service";
import IndustriesWeServe from "../../components/Industries-We-Serve/IndustriesWeServe";

const SmediaAdsService = () => {
  const { id } = useParams();
  const [serviceItem, setServiceItem] = useState(null);

  useEffect(() => {
    //! Find the service that matches the id
    const foundService = social_media_ads.find(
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
  console.log(serviceItem);
  return (
    <section>
      <ServiceHero
        headLine={serviceItem.title}
        subHeadLine={serviceItem.headline}
      />
      <WhyChooseService
        title={serviceItem?.choseThisService}
        picture={assets.clientVideo}
        altText={"client-video"}
        whyChoose={serviceItem?.whyChoose}
        subTitle={serviceItem?.benefitsT}
      />
      <DevService
        title={serviceItem?.title}
        devService={serviceItem?.devService}
        picture={assets.clientVideo}
        altText={"client-video"}
      />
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

export default SmediaAdsService;
