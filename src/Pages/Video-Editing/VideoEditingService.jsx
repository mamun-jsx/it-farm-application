import React, { useEffect, useState } from "react";
import ServiceHero from "../../components/Service-Hero-Section/ServiceHero";
import { useParams } from "react-router-dom";
import LoadingScreen from "../../components/Loading-Animation/LoadingScreen";
import { assets } from "../../assets/assets";
import DevProcess from "../../components/Dev-Process-section/DevProcess";
import DevService from "../../components/Dev-Service-section/DevService";
import WhyChooseService from "../../components/Why-Choose-Service/WhyChooseService";
import EmailCollect from "../../components/Call-TO-Action/EmailCollect";
import ReadyTOBuild from "../../components/Ready-To-Build-section/ReadyTOBuild";
import { video_editing } from "../../assets/All-Json-Apis/Services-Apis/Video_Edit_service";
import IndustriesWeServe from "../../components/Industries-We-Serve/IndustriesWeServe";

const VideoEditingService = () => {
  const { id } = useParams();
  const [serviceItem, setServiceItem] = useState(null);

  useEffect(() => {
    //! Find the service that matches the id
    const foundService = video_editing.find(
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
        picture={serviceItem?.picture}
        altText={serviceItem?.altText}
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
      <ReadyTOBuild
        title={"📞 Ready to Enhance Your Videos with Expert Editing?"}
        description={
          "Partner with Zaker IT Solutions for professional video editing that drives results."
        }
        subTitle={"✅ Contact us now for a FREE video editing consultation!"}
      />

      <IndustriesWeServe items={serviceItem?.industryWeServ} />
      <EmailCollect />
    </section>
  );
};

export default VideoEditingService;
