import { Facebook, Twitter, Linkedin, Youtube, Instagram, Link } from "lucide-react";

export default function ThriveHeader() {
  return (
    <header className=" lg:px-36 md:px-12 px-4 py-10 container  mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        {/* Left Section - Logo and Description */}
        <div className="space-y-4">
          {/* Logo using your exact design */}
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-600 rounded-md flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm"></div>
              </div>
              <span className="text-xl font-bold">thrive</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed max-w-md">
            Thrive Internet Marketing Agency is a full-service digital marketing
            agency. Attract, Impress, and Convert more leads online and get
            results with Thrive.
          </p>
        </div>

        {/* Center Section - Large Thrive Logo */}
        <div className="flex justify-center">
          <div className="flex items-center space-x-3">
            <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center">
              <div className="w-8 h-8 bg-white rounded-md"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-4xl font-bold text-gray-800">Thrive</span>
            </div>
          </div>
        </div>

        {/* Right Section - Social Media and Contact */}
        <div className="space-y-4 lg:text-right">
          {/* Social Media Icons */}
          <div className="flex justify-center lg:justify-end space-x-2">
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
              <Facebook className="w-5 h-5 text-white" />
            </div>
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
              <Twitter className="w-5 h-5 text-white" />
            </div>
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
              <Linkedin className="w-5 h-5 text-white" />
            </div>
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
              <Youtube className="w-5 h-5 text-white" />
            </div>
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
              <Instagram className="w-5 h-5 text-white" />
            </div>
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
              <div className="w-5 h-5 text-white font-bold text-xs flex items-center justify-center">
                T
              </div>
            </div>
          </div>

          {/* Phone Number */}
          <div className="text-center lg:text-right">
            <span className="text-gray-600 text-sm">CALL </span>
            <span className="text-gray-800 font-bold text-lg">
              866.908.4748
            </span>
          </div>

          {/* Navigation Links */}
          <div className="flex justify-center lg:justify-end space-x-6 text-sm">
            <a
              href="#"
              className="text-green-700 hover:text-green-800 flex items-center"
            >
              Contact Us <span className="ml-1">›</span>
            </a>
            <a
              href="#"
              className="text-green-700 hover:text-green-800 flex items-center"
            >
              Thrive Gives Back <span className="ml-1">›</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
