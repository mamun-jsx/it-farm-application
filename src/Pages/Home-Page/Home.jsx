import HomeHero from "../../components/Hero-Section/HomeHero";
// import ClientResult from "../../components/Client-video/ClientResult";
import WhatOurClientSay from "../../components/Client-Review/WhatOurClientSay";
import ServiceArea from "../../components/Home-Service-Section/ServiceArea";
import CallTOAction from "../../components/Call-TO-Action/CallTOAction";

import EmailCollect from "../../components/Call-TO-Action/EmailCollect";
import ReviewSection from "../../components/About-Us/ReviewSection";
import BlogSection from "../../components/BlogSection/BlogSection";
import IndustriesWeServe from "../../components/Industries-We-Serve/IndustriesWeServe";
import MarqueSection from "../../components/Marque-Section/MarqueSection";

const Home = () => {
  return (
    <section>
      <HomeHero />
      <ReviewSection />
      {/* <ClientResult /> */}
      {/* our popular service section is----> marqueSection */}
      <MarqueSection />
      <br /> <br />
      <WhatOurClientSay />
      <ServiceArea />
      <IndustriesWeServe
        items={[
          "E-commerce Solutions",
          "Real Estate & Property",
          "Corporate & Enterprise",
          "Non-Profit Organizations",
          "Technology & Startups",
          "Marketing & Advertising",
          "Entertainment & Event Management",
          "Video Editing Industry",
        ]}
      />
      <CallTOAction />
      <BlogSection />
      <EmailCollect />
    </section>
  );
};

export default Home;
