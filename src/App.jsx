import { Route, Routes, useMatch } from "react-router-dom";
import Home from "./Pages/Home-Page/Home";
import AboutUs from "./Pages/About-Us/AboutUs";
import ContactUs from "./Pages/Contact-Us/ContactUs";
import NavBar from "./components/Menu/NavBar";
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
import DashboardLayout from "./Dashboard/Layout/DashboardLayout";
import PostBlog from "./Dashboard/Blog-Pages/PostBlog";
import BlogCRUD from "./Dashboard/Blog-Pages/BlogCRUD";
import ContactUsFdata from "./Dashboard/Client-Form-Data/ContactUsFdata";
import ClientEmail from "./Dashboard/Client-Email-Data/ClientEmail";
import NotFound from "./Pages/Not-Found-Page/NotFound";
import { Toaster } from "sonner";
import AllBlog from "./Pages/Blog-Pages/AllBlog";
import ComingSoon from "./Pages/Coming-Soon-Page/ComingSoon";
import TermsAndConditions from "./Pages/Terms-And-Conditions/TermsAndConditions";
import PrivacyPolicy from "./Pages/Privacy-And-Policy/PrivacyPolicy";
import BlogDetailsPage from "./Pages/Blog-Pages/BlogDetailsPage";
import PopUpFormData from "./Dashboard/Pop-Up-Form-Data/PopUpFormData";
import Login from "./Pages/Admin-Login/Login";
import ProtectedRoute from "./Pages/Protected-Route/ProtectedRoute";

const App = () => {
  const IsAdminRoute = useMatch("/dashboard/admin/*"); // check the route is belongs from admin or not

  return (
    <section>
      {/* Website menu || Navbar */}
      <nav className={`${IsAdminRoute ? "hidden" : "block"}`}>
        {/* hide the public nav if it is admin */}
        <NavBar />
      </nav>
      {/*__________________ Website routes______________________  */}
      <Routes>
        <Route path="*" element={<NotFound />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/login-admin-to-dashboard" element={<Login />} />

        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/privacy-and-policy" element={<PrivacyPolicy />} />

        {/* ---------------------- Blogs For User------------------ */}
        <Route path="/all-blogs" element={<AllBlog />} />
        <Route path="/blog-details/:id" element={<BlogDetailsPage />} />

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
        {/* -----------------------Admin Dashboard----------------------- */}
        <Route path="/dashboard/admin" element={<DashboardLayout />}>
          <Route
            path="/dashboard/admin/blog-post"
            element={
              <ProtectedRoute>
                <PostBlog />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/admin/blog-update"
            element={
              <ProtectedRoute>
                <BlogCRUD />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/admin/client-request"
            element={
              <ProtectedRoute>
                <ContactUsFdata />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/admin/client-email"
            element={
              <ProtectedRoute>
                <ClientEmail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/admin/pop-up-form-data"
            element={
              <ProtectedRoute>
                <PopUpFormData />
              </ProtectedRoute>
            }
          />
          <Route path="/dashboard/admin/blog-post" />
        </Route>
      </Routes>

      <footer className={`${IsAdminRoute ? "hidden" : "block"}`}>
        <Footer />
      </footer>
      <Toaster />
    </section>
  );
};

export default App;
