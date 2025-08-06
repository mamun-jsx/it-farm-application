import { useEffect, useState } from "react";
import ServiceCard from "../../components/Service-Card/ServiceCard";
import ServiceHero from "../../components/Service-Hero-Section/ServiceHero";
import LoadingScreen from "../../components/Loading-Animation/LoadingScreen";
import { assets } from "../../assets/assets";
import DevService from "../../components/Dev-Service-section/DevService";
import DevProcess from "../../components/Dev-Process-section/DevProcess";
import EmailCollect from "../../components/Call-TO-Action/EmailCollect";
import ReadyTOBuild from "../../components/Ready-To-Build-section/ReadyTOBuild";
import { social_media_ads } from "../../assets/All-Json-Apis/Services-Apis/Social_Media_Ads_service";
import { social_media_advertising_page } from "../../assets/All-Json-Apis/Page-Content-Apis/Social-Media-Ads-Page/social_media_ads_page";
import FAQ from "../../components/FAQ/FAQ";
import WhyThisService from './../../components/WhyThisService/WhyThisService';

const SocialMediaAdvertising = () => {
  const [socialMediaAds, setSocialMediaAds] = useState([]);
  const [socialMediaAdsPage, setSocialMediaAdsPage] = useState(null);

  useEffect(() => {
    // render all page content
    setSocialMediaAdsPage(social_media_advertising_page);
  }, []);

  useEffect(() => {
    // render all sub category
    setSocialMediaAds(social_media_ads);
  }, []);
  if (socialMediaAdsPage === null) {
    return <LoadingScreen />;
  }
  return (
    <section>
      <ServiceHero
        headLine={"Social Media Advertising Services"}
        subHeadLine={
          "Boost Your Brand’s Reach with Expert Social Media Advertising"
        }
      />
      <main className="max-w-7xl w-11/12 mx-auto">
        <WhyThisService
          title={socialMediaAdsPage?.whyMatters}
          subTitle={socialMediaAdsPage?.shortDescription}
          picture={'https://res.cloudinary.com/domsvgz4h/image/upload/v1754422031/2150063134_w7irsb.jpg'}
          altText={"normal-text"}
          whyChoose={socialMediaAdsPage?.WWOffer}
          extraSubTitle={socialMediaAdsPage?.subTitle}
        />
        {/* 3rd section */}
        <DevService
          title={"Social Media Ads Related All Services down Below"}
          devService={socialMediaAdsPage?.serviceIncludes}
          picture={assets?.clientVideo}
          altText={""}
          subTitle={socialMediaAdsPage?.serviceTitle}
        />

        {/* Forth Section */}
        <DevProcess
          title={socialMediaAdsPage?.processSubTitle}
          picture={assets.clientVideo}
          altText={"alt"}
          process={socialMediaAdsPage?.devProcess}
        />
        <div className="w-11/12 my-10 mx-auto md:w-10/12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {socialMediaAds?.map((item) => (
            <ServiceCard
              item={item}
              basePath="social-media-advertising"
              key={item?.id}
            />
          ))}
        </div>
      </main>
      <ReadyTOBuild
        title={"📞 Ready to Amplify Your Brand with Social Media Advertising?"}
        subTitle={
          "✅ Contact us today for a FREE social media advertising consultation!"
        }
        description={
          "Partner with Zaker IT Solutions for expert social media advertising management."
        }
      />
      <FAQ FAQ={socialMediaAdsPage?.FAQ} />

      <EmailCollect />
    </section>
  );
};

export default SocialMediaAdvertising;
