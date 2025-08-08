import { useState } from "react";
import {
  Share2,
  Facebook,
  MessageCircle,
  Twitter,
  Code,
  Linkedin,
  Instagram,
  Github,
  Youtube,
  X,
} from "lucide-react";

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
    icon: Code,
    href: "/contact-us",
    color: "#FF5733",
    index: 3,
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

export default function CircularSocialMenu() {
  const [isActive, setIsActive] = useState(false);

  const toggleMenu = () => {
    setIsActive(!isActive);
  };

  return (
    <div
      className={`menu relative w-[280px] h-[280px] flex items-center justify-center ${
        isActive ? "active" : ""
      }`}
    >
      {/* Toggle Button */}
      <div
        className="ButtonCustom mt-[80px] toggle  relative h-[50px] w-[50px] bg-primary rounded-full shadow-md flex items-center justify-center text-white text-2xl cursor-pointer transition-all duration-[1250ms] z-[5] hover:shadow-lg"
        onClick={toggleMenu}
      >
        <div className="relative w-6 h-6">
          {/* Share Icon */}
          <div
            className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
              isActive
                ? "opacity-0 rotate-180 scale-75"
                : "opacity-100 rotate-0 scale-100"
            }`}
          >
            <Share2 size={18} />
          </div>

          {/* Cross Icon */}
          <div
            className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
              isActive
                ? "opacity-100 rotate-0 scale-100"
                : "opacity-0 rotate-180 scale-75"
            }`}
          >
            <X size={18} />
          </div>
        </div>
      </div>

      {/* Social Icons */}
      {socialLinks.map((social, index) => {
        const Icon = social.icon;
        return (
          <li
            key={index}
            className="social-item absolute left-0 list-none transition-all duration-500"
            style={{
              "--i": social.index,
              "--clr": social.color,
              transform: `rotate(calc(360deg / 8 * ${social.index}))`,
              transformOrigin: "140px",
              transitionDelay: `calc(0.05s * ${social.index})`,
            }}
          >
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link relative w-[60px] h-[60px] bg-white flex items-center justify-center rounded-full text-[1.75rem] shadow-md transition-all duration-500 hover:shadow-lg"
              style={{
                transform: `rotate(calc(360deg / -8 * ${social.index}))`,
                color: social.color,
              }}
            >
              <Icon size={28} />
            </a>
          </li>
        );
      })}

      <style>{`
        .menu.active .toggle {
          transform: rotate(360deg);
          box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15),
            0 0 0 2px #333,
            0 0 0 8px #fff;
        }

        .social-item {
          scale: 0;
        }

        .menu.active .social-item {
          scale: 1;
        }

        .social-link:hover {
          font-size: 2.5rem;
          box-shadow: 0 0 0 2px var(--clr),
            0 0 0 6px #fff;
        }

        .social-link:hover svg {
          width: 40px;
          height: 40px;
        }
      `}</style>
    </div>
  );
}
