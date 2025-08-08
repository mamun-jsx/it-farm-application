import React from "react";

const BottomFooter = ({ socialLinks }) => {
  return (
    <div className="border-t border-gray-700 pt-8 flex justify-center px-4">
      <div className="w-full max-w-6xl flex flex-col items-center text-center gap-4">
        {/* ✅ Top: Copyright Text - always centered */}
        <div>
          <span className="text-[10px] md:text-[16px] text-gray-400">
            © {new Date().getFullYear()} - ZAKER IT SOLUTION Marketing Agency.
            All rights reserved.
          </span>
        </div>

        {/* ✅ Bottom: Social Icons - visible on md and below, hidden on lg+ */}
        <div className="flex gap-4 lg:hidden">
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
  );
};

export default BottomFooter;
