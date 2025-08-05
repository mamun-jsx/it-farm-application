import React, { useEffect, useState } from "react";
import ServiceCard from "../../components/Service-Card/ServiceCard";
import ServiceHero from "../../components/Service-Hero-Section/ServiceHero";
import { assets } from "../../assets/assets";
import DevProcess from "../../components/Dev-Process-section/DevProcess";
import DevService from "../../components/Dev-Service-section/DevService";
import WhyChooseService from "../../components/Why-Choose-Service/WhyChooseService";

import LoadingScreen from "../../components/Loading-Animation/LoadingScreen";
import EmailCollect from "../../components/Call-TO-Action/EmailCollect";
import ReadyTOBuild from "../../components/Ready-To-Build-section/ReadyTOBuild";
import { video_editing_page } from "../../assets/All-Json-Apis/Page-Content-Apis/Video-Editing-Page/video_editing_page";
import { video_editing } from "../../assets/All-Json-Apis/Services-Apis/Video_Edit_service";
import FAQ from "../../components/FAQ/FAQ";
import WhyThisService from "../../components/WhyThisService/WhyThisService";

const VideoEditing = () => {
  const [videoData, setVideoData] = useState([]);
  const [videoEditPage, setVideoEditPage] = useState(null);
  useEffect(() => {
    // all content of video edit page
    setVideoEditPage(video_editing_page);
  }, []);

  useEffect(() => {
    // render video edit related all sub category
    setVideoData(video_editing);
  }, []);
  if (videoEditPage === null) {
    return <LoadingScreen />;
  }
  return (
    <section>
      <ServiceHero
        headLine={"Video Editing Services"}
        subHeadLine={
          "Professional Video Editing That Brings Your Vision to Life"
        }
      />
      <main className="max-w-7xl w-11/12 mx-auto">
        <WhyThisService
          title={videoEditPage?.whyMatters}
          subTitle={videoEditPage?.shortDescription}
          picture={'https://res.cloudinary.com/domsvgz4h/image/upload/v1754399746/Video-editing_nqqpku.jpg'}
          altText={"normal-text"}
          whyChoose={videoEditPage?.WWOffer}
          extraSubTitle={videoEditPage?.subTitle}
        />
        {/* 3rd section */}
        <DevService
          title={"Video Edit Related All Services down Below"}
          devService={videoEditPage?.serviceIncludes}
          picture={assets?.clientVideo}
          altText={""}
          subTitle={videoEditPage?.serviceTitle}
        />

        {/* Forth Section */}
        <DevProcess
          title={videoEditPage?.processSubTitle}
          picture={assets.clientVideo}
          altText={"alt"}
          process={videoEditPage?.devProcess}
        />
        <div className="w-11/12 mt-5 mx-auto  grid grid-cols-1 md:grid-cols-3 gap-6">
          {videoData?.map((item) => (
            <ServiceCard item={item} basePath="video-editing" key={item?.id} />
          ))}
        </div>
        <br />
      </main>
      <ReadyTOBuild
        description={
          "Partner with Zaker IT Solutions for expert social media advertising management."
        }
        subTitle={
          "✅ Contact us today for a FREE social media advertising consultation!"
        }
        title={"📞 Ready to Amplify Your Brand with Social Media Advertising?"}
      />
      <FAQ FAQ={videoEditPage?.FAQ} />
      <EmailCollect />
    </section>
  );
};

export default VideoEditing;
