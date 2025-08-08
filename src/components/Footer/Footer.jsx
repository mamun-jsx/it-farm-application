import { Link } from "react-router-dom";
import CircularSocialMenu, { socialLinks } from "../Menu/SocialMenu";
import ContactFormCTA from "../CTA-Form/ContactFormCTA";
import { footerItem } from "./footerLinks";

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
        <div className="border-t border-gray-700 pt-8 flex justify-center">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 w-full px-4 max-w-6xl">
            <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-gray-400 text-center md:text-left">
              <span className="text-[10px] md:text-[12px] lg:[16px]">
                © {new Date().getFullYear()} - ZAKER IT SOLUTION Marketing
                Agency. All rights reserved.
              </span>

              <div className="flex flex-wrap items-center gap-4 font-bold">
                <span className="hidden lg:block">|</span>
                <Link
                  to="/privacy-and-policy"
                  onClick={() => scroll(0, 0)}
                  className="hover:text-white transition-colors lg:text-[16px] text-[12px]"
                >
                  Privacy Policy
                </Link>
                <span className="hidden lg:block">|</span>
                <Link
                  to="/terms-and-conditions"
                  onClick={() => scroll(0, 0)}
                  className="hover:text-white transition-colors lg:text-[16px] text-[12px]"
                >
                  Terms & Conditions
                </Link>
              </div>

              {/* ✅ Social Icons – show on sm & md, hide on lg and above */}
              <div className="flex gap-3 mt-2 lg:hidden justify-center">
                {socialLinks?.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xl"
                    style={{ color: social.color }}
                  >
                    <social.icon />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Menu */}
      <div className="fixed bottom-0 left-0 hidden lg:block z-50">
        <CircularSocialMenu />
      </div>

      {/* Contact CTA */}
      <ContactFormCTA />
    </footer>
  );
}
