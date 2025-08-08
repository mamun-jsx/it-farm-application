import { useState } from "react";
import { Share2, Facebook, MessageCircle, Twitter, Code, Linkedin, Instagram, Github, Youtube, X } from 'lucide-react';

export const socialLinks = [
  {
    icon: Facebook,
    href: "https://web.facebook.com/zakeritsolutions",
    color: "#1877f2",
    index: 0,
  },
  {
    icon: MessageCircle,
    href: "https://wa.me/8801540122046",
    color: "#25d366",
    index: 1,
  },
  {
    icon: Twitter,
    href: "https://x.com/zakeritsolution",
    color: "#1da1f2",
    index: 2,
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/zaker-it-solutions?fbclid=IwY2xjawMCB8FleHRuA2FlbQIxMABicmlkETBKc2ZBNExVWTF2OFVxa1M3AR6YsKf8NMj9ErHzEn5oTYJXKehBJRF4hDYh209YCrhpp_ji4jcSSzQ9c-_ovg_aem_LwsxsGWSomj7zOY_jE5Jig",
    color: "#0a66c2",
    index: 4,
  },
  {
    icon: Instagram,
    href: "https://www.instagram.com/zakeritsolutions/?fbclid=IwY2xjawMB8btleHRuA2FlbQIxMQBicmlkETBKc2ZBNExVWTF2OFVxa1M3AR54UsyBSLayj-YuV8CeLn7nLG_1yM31H4FbmRxk841gkBX1eW590BfcLicAvw_aem_603O1lM5bzjXwCbrOR7rQQ",
    color: "#c32aa3",
    index: 5,
  },
  {
    icon: Github,
    href: "https://github.com/ZAKER-IT-SOLUTIONS",
    color: "#1b1e21",
    index: 6,
  },
  {
    icon: Youtube,
    href: "https://www.youtube.com/@zakeritsolutions",
    color: "#ff0000",
    index: 7,
  },
];

export default function VerticalSocialMenu() {
  const [isActive, setIsActive] = useState(false);

  const toggleMenu = () => {
    setIsActive(!isActive);
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div
        className={`menu relative flex flex-col items-center ${isActive ? "active" : ""
          }`}
      >
        {/* Social Icons - positioned above the toggle button */}
        <div className="flex flex-col-reverse items-center mb-4">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <div
                key={index}
                className="social-item mb-3 last:mb-0 transition-all duration-500 ease-out"
                style={{
                  "--i": social.index,
                  "--clr": social.color,
                  transitionDelay: `calc(0.05s * ${social.index})`,
                  transform: isActive
                    ? `translateY(0) scale(1)`
                    : `translateY(20px) scale(0)`,
                  opacity: isActive ? 1 : 0,
                }}
              >
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link relative w-[60px] h-[60px] bg-white flex items-center justify-center rounded-full text-[1.75rem] shadow-md transition-all duration-300 hover:shadow-lg border-2 border-transparent"
                  style={{
                    color: social.color,
                  }}
                >
                  <Icon size={28} />
                </a>
              </div>
            );
          })}
        </div>

        {/* Toggle Button */}
        <div
          className="toggle relative h-[60px] w-[60px] bg-primary border rounded-full shadow-lg flex items-center justify-center text-white text-2xl cursor-pointer transition-all duration-500 z-[5] hover:shadow-xl"
          onClick={toggleMenu}
        >
          <div className="relative w-6 h-6">
            {/* Share Icon */}
            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${isActive
                ? "opacity-0 rotate-180 scale-75"
                : "opacity-100 rotate-0 scale-100"
                }`}
            >
              <Share2 size={20} />
            </div>
            {/* Cross Icon */}
            <div
              className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${isActive
                ? "opacity-100 rotate-0 scale-100"
                : "opacity-0 rotate-180 scale-75"
                }`}
            >
              <X size={20} />
            </div>
          </div>
        </div>

        <style jsx>{`
          .menu.active .toggle {
            transform: rotate(360deg);
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15),
              0 0 0 3px #333,
              0 0 0 8px #fff;
          }

          .social-link:hover {
            transform: scale(1.1);
            box-shadow: 0 0 0 3px var(--clr),
              0 0 0 8px #fff,
              0 8px 16px rgba(0, 0, 0, 0.2);
          }

          .social-link:hover svg {
            transform: scale(1.2);
          }

          .social-item {
            filter: blur(0px);
          }

          .menu:not(.active) .social-item {
            filter: blur(2px);
          }
        `}</style>
      </div>
    </div>
  );
}
