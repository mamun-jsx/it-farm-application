import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home-Page/Home";
import AboutUs from "./Pages/About-Us/AboutUs";
import ContactUs from "./Pages/Contact-Us/ContactUs";
import WebDevelopment from "./Pages/Web-Development/WebDevelopment";
import DigitalMarketing from "./Pages/Digital-Marketing/DigitalMarketing";
import GraphicDesign from "./Pages/Graphic-Design/GraphicDesign";
import VideoEditing from "./Pages/Video-Editing/VideoEditing";
import SocialMediaAdvertising from "./Pages/Social-Media-Advertising/SocialMediaAdvertising";
import Footer from "./components/Footer/Footer";
import WebService from "./Pages/Web-Development/WebService";
import DigitalMarketingService from "./Pages/Digital-Marketing/DigitalMarketingService";
import GraphicService from "./Pages/Graphic-Design/GraphicService";
import VideoEditingService from "./Pages/Video-Editing/VideoEditingService";
import SmediaAdsService from "./Pages/Social-Media-Advertising/SmediaAdsService";
import NotFound from "./Pages/Not-Found-Page/NotFound";
import { Toaster } from "sonner";
import ComingSoon from "./Pages/Coming-Soon-Page/ComingSoon";
import TermsAndConditions from "./Pages/Terms-And-Conditions/TermsAndConditions";
import PrivacyPolicy from "./Pages/Privacy-And-Policy/PrivacyPolicy";
import Navbar from "./components/Menu/Navbar/Navbar";

const App = () => {
  return (
    <section>
      {/* Website menu || Navbar */}
      <nav className="block">
        <Navbar />
      </nav>
      {/*__________________ Website routes______________________  */}
      <Routes>
        <Route path="*" element={<NotFound />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact-us" element={<ContactUs />} />

        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/privacy-and-policy" element={<PrivacyPolicy />} />

        {/* ------------------ Web-Development  --------------------- */}
        <Route path="/web-development" element={<WebDevelopment />} />
        <Route path="/web-development/:id" element={<WebService />} />

        {/* -----------------------Digital Marketing----------------------- */}
        <Route path="/digital-marketing" element={<DigitalMarketing />} />
        <Route
          path="/digital-marketing/:id"
          element={<DigitalMarketingService />}
        />

        {/* -----------------------GRAPHICS Design----------------------- */}
        <Route path="/graphic-design" element={<GraphicDesign />} />
        <Route path="/graphic-design/:id" element={<GraphicService />} />

        {/* -----------------------Video Editing----------------------- */}
        <Route path="/video-editing" element={<VideoEditing />} />
        <Route path="/video-editing/:id" element={<VideoEditingService />} />

        {/* -----------------------Social Media Advertising----------------------- */}
        <Route
          path="/social-media-advertising"
          element={<SocialMediaAdvertising />}
        />
        <Route
          path="/social-media-advertising/:id"
          element={<SmediaAdsService />}
        />
      </Routes>

      <footer className="block">
        <Footer />
      </footer>
      <Toaster />
    </section>
  );
};

export default App;
