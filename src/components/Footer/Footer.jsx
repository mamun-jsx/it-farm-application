import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import CircularSocialMenu from "../Menu/SocialMenu";
import ContactFormCTA from "../CTA-Form/ContactFormCTA";
import { navItems } from './../Menu/NavBar';

export default function Footer() {
  const footerItems = navItems
  console.log(footerItems);
  const cities = [
    // Column 1
    ["ARLINGTON", "ATLANTA", "AUSTIN", "BALTIMORE", "CHICAGO"],
    // Column 2
    ["CLEVELAND", "DALLAS", "DENVER", "HOUSTON", "JACKSONVILLE"],
    // Column 3
    ["KANSAS CITY", "LAS VEGAS", "LOS ANGELES", "LOUISVILLE", "NEW YORK CITY"],
    // Column 4
    ["MIAMI", "MINNEAPOLIS", "PHOENIX", "NEW ORLEANS", "ORLANDO"],
    // Column 5
    ["PHILADELPHIA", "PORTLAND", "SAN ANTONIO", "SAN DIEGO", "SEATTLE"],
  ];

  return (
    <footer className="bg-black text-white relative">
      <div className="py-10 max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Growing Businesses Since 2005
          </h2>
          <p className="text-xl text-gray-300 flex items-center justify-center gap-2">
            Made with <Heart className="w-5 h-5 text-red-500 fill-current" /> in
            25 cities around the world
          </p>
        </div>

        {/* Cities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {cities.map((column, columnIndex) => (
            <div key={columnIndex} className="space-y-3">
              {column.map((city, cityIndex) => (
                <Link
                  key={cityIndex}
                  href="#"
                  className="block text-gray-300 hover:text-white transition-colors text-sm font-medium"
                >
                  {city}
                </Link>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-8 flex justify-center">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright and Links */}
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
                  Terms
                </Link>
                <span>/</span>
                <Link
                  onClick={() => scroll(0, 0)}
                  to="/terms-and-conditions"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accessibility Button - Bottom Left */}
      <div className="fixed bottom-0 left-0 hidden lg:block">
        <CircularSocialMenu />
      </div>

      {/* CTA Button - Bottom Right */}
      <ContactFormCTA />
    </footer>
  );
}
