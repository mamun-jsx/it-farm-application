import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import CircularSocialMenu from "../Menu/SocialMenu";
import ContactFormCTA from "../CTA-Form/ContactFormCTA";
import { footerItem } from "./footerLinks";

export default function Footer() {
  return (
    <footer className="bg-black text-white relative">
      <div className="py-10 max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Growing Businesses Since 2023
          </h2>
          <p className="text-xl text-gray-300 flex items-center justify-center gap-2">
            Made with{" "}
            <Heart className="w-5 h-5 animate-pulse  text-red-500 fill-current" />{" "}
            in 25 services around the world
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {footerItem.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <Link to={category.url} onClick={() => scroll(0, 0)}>
                <h3 className="text-lg font-semibold mb-3">{category.title}</h3>
              </Link>
              <ul className="space-y-2">
                {category.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.href}
                      className="text-sm text-gray-300 hover:text-white transition-colors"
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
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-gray-400">
              <span>
                © {new Date().getFullYear()} - ZAKER IT SOLUTION Marketing
                Agency. All rights reserved.
              </span>
              <div className="flex flex-wrap items-center gap-4 font-bold">
                <span>/</span>
                <Link
                  to="/privacy-and-policy"
                  onClick={() => scroll(0, 0)}
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
                <span>/</span>
                <Link
                  to="/terms-and-conditions"
                  onClick={() => scroll(0, 0)}
                  className="hover:text-white transition-colors"
                >
                  Terms & Conditions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Menu */}
      <div className="fixed bottom-0 left-0 hidden lg:block">
        <CircularSocialMenu />
      </div>

      {/* Contact CTA */}
      <ContactFormCTA />
    </footer>
  );
}