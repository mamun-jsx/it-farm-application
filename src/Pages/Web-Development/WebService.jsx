import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ServiceHero from "../../components/Service-Hero-Section/ServiceHero";
import LoadingScreen from "../../components/Loading-Animation/LoadingScreen";
import { assets } from "../../assets/assets";
import DevService from "../../components/Dev-Service-section/DevService";
import DevProcess from "../../components/Dev-Process-section/DevProcess";
import WhyChooseService from "../../components/Why-Choose-Service/WhyChooseService";
import EmailCollect from "../../components/Call-TO-Action/EmailCollect";
import { web_development } from "../../assets/All-Json-Apis/Services-Apis/Web_Development_service";
import IndustriesWeServe from "../../components/Industries-We-Serve/IndustriesWeServe";
import WhyThisService from './../../components/WhyThisService/WhyThisService';

const WebService = () => {
  const { id } = useParams();
  const [serviceItem, setServiceItem] = useState(null);
  useEffect(() => {
    //! Find the service that matches the id
    const foundService = web_development.find(
      (item) => String(item.id) === String(id)
    );
    setServiceItem(foundService);
  }, [id]);

  // Show loading state
  if (serviceItem === null) {
    return <LoadingScreen />;
  }
console.log(serviceItem)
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
      <WhyThisService
        title={serviceItem?.choseThisService}
        extraSubTitle={serviceItem?.benefitsOfService}
        subTitle={serviceItem?.whyChoose}
        whyChoose={serviceItem?.benefits}
        picture={serviceItem?.image}
        altText={serviceItem?.altText}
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
      <IndustriesWeServe items={serviceItem?.industryWeServ} />
      <EmailCollect />
    </section>
  );
};

export default WebService;
