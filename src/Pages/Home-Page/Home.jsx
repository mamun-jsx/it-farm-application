import HomeHero from "../../components/Hero-Section/HomeHero";
import ClientResult from "../../components/Client-video/ClientResult";
import WhatOurClientSay from "../../components/Client-Review/WhatOurClientSay";
import ServiceArea from "../../components/Home-Service-Section/ServiceArea";
import CallTOAction from "../../components/Call-TO-Action/CallTOAction";
import BlogCard from "../../components/Blog-Card-section/BlogCard";
import Divider from "../../components/Custom-Divider/Divider";
import { Link } from "react-router-dom";
import EmailCollect from "../../components/Call-TO-Action/EmailCollect";
import ReviewSection from "../../components/About-Us/ReviewSection";
import BlogSection from "../../components/BlogSection/BlogSection";

const Home = () => {

  return (
    <section>
      <HomeHero />
      <ReviewSection />
      <ClientResult />
      <WhatOurClientSay />
      <ServiceArea />
      <CallTOAction />
      <BlogSection />
      <EmailCollect />
     
    </section>
  );
};

export default Home;
