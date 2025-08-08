import { Link } from "react-router-dom";
import CircularSocialMenu, { socialLinks } from "../Menu/SocialMenu";
import ContactFormCTA from "../CTA-Form/ContactFormCTA";
import { footerItem } from "./footerLinks";
import BottomFooter from "./BottomFooter";

export default function Footer() {
  return (
    <footer className="bg-black text-white relative">
      <div className="py-10 max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-xl md:text-5xl font-bold mb-4">
            Growing Businesses Since 2023
          </h2>
          <p className="md:text-xl text-[15px] text-gray-400 flex items-center justify-center gap-2">
            Made with <span className="animate-pulse">❤️</span> in 25 services
            around the world
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {footerItem.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <Link to={category.url} onClick={() => scroll(0, 0)}>
                <h3 className="text-[14px] font-semibold text-gray-300 hover:text-white mb-3">
                  {category.title}
                </h3>
              </Link>
              <ul className="space-y-2">
                {category.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.href}
                      className="text-sm text-gray-400 hover:text-white hover:underline transition-colors"
                      onClick={() => scroll(0, 0)}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <BottomFooter socialLinks={socialLinks} />
      </div>

      {/* Social Menu */}
      <div className="fixed -bottom-10 left-10 hidden lg:block z-50">
        <CircularSocialMenu />
      </div>

      {/* Contact CTA */}
      <ContactFormCTA />
    </footer>
  );
}
