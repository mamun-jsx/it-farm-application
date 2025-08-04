import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  TrendingUp,
  Search,
  Phone,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

// Navigation data structure with different layouts
export const navItems = [
  {
    name: "SERVICES",
    href: "/services",
    layout: "promotional", // Left promotional content + right columns
    dropdown: {
      promotional: {
        title: "Transform Your Business",
        subtitle:
          "Get comprehensive digital marketing solutions that drive real results",
        cta: {
          text: "Get Free Consultation",
          href: "/contact-us",
        },
        features: [
          "✓ 30-day money-back guarantee",
          "✓ Dedicated account manager",
          "✓ 24/7 support included",
        ],
      },
      columns: [
        {
          title: "Web Development",
          url: "web-development",
          links: [
            {
              name: "Shopify Development",
              href: "web-development/shopify",
            },
            {
              name: "WordPress Development",
              href: "/web-development/wordpress",
            },
            {
              name: "Webflow Development",
              href: "/web-development/web-flow",
            },
            {
              name: "Laravel Website Development",
              href: "/web-development/laravel-website",
            },
          ],
        },
        {
          title: "Digital Marketing",
          url: "digital-marketing",
          links: [
            {
              name: "Pay-Per-Click Advertising (PPC)",
              href: "/digital-marketing/pay-per-click",
            },
            {
              name: "Search Engine Optimization (SEO)",
              href: "/digital-marketing/seo",
            },
            {
              name: "Content Marketing",
              href: "/digital-marketing/content-marketing",
            },
            {
              name: "Email Marketing",
              href: "/digital-marketing/email-marketing",
            },
            {
              name: "Conversion Rate Optimization (CRO)",
              href: "/digital-marketing/cro",
            },
            {
              name: "Influencer & Affiliate Marketing",
              href: "/digital-marketing/%20influencer&affiliatemarketing",
            },
            // {
            //   name: "Online Reputation Management",
            //   href: "/%20onlinereputationmanagement",
            // },
          ],
        },
        {
          title: "Graphic Design",
          url: "graphic-design",
          links: [
            {
              name: "Logo & Brand Identity Design",
              href: "/graphic-design/logo-&-brand",
            },
            {
              name: "Marketing Collateral Design",
              href: "/graphic-design/marketing-collateral",
            },
            {
              name: "Social Media Graphics Design",
              href: "/graphic-design/social-media-graphics",
            },
            {
              name: "Packaging & Label Design",
              href: "/graphic-design/packaging-&-label",
            },
            {
              name: "Motion Graphics Design",
              href: "/graphic-design/motion-graphics",
            },
          ],
        },
        {
          title: "Video Editing",
          url: "video-editing",
          links: [
            {
              name: "Corporate & Promotional Video Production",
              href: "/video-editing/corporate-promotional-video",
            },
            {
              name: "Social Media Video Editing",
              href: "/video-editing/social-media-video",
            },
            {
              name: "Event & Conference Video Editing",
              href: "/video-editing/event-conference",
            },
            {
              name: "Color Grading & Correction",
              href: "/video-editing/color-grading",
            },
            {
              name: "Sound Editing & Mixing",
              href: "/video-editing/sound-editing",
            },
            {
              name: "Motion Graphics & Effects Integration",
              href: "/video-editing/motion-graphics",
            },
          ],
        },
        {
          title: "Social Media Advertising",
          url: "social-media-advertising",
          links: [
            {
              name: "Facebook Ads Management",
              href: "/social-media-advertising/facebookadsmanagementservice",
            },
            {
              name: "Instagram Ads Management",
              href: "/social-media-advertising/instagramadsmanagementservice",
            },
            {
              name: "LinkedIn Ads Management",
              href: "/social-media-advertising/linkedinadsmanagement",
            },
            {
              name: "Twitter Ads Management",
              href: "/social-media-advertising/twitteradsmanagmentservice",
            },
            {
              name: "TikTok Ads Management",
              href: "/social-media-advertising/motiongraphics&effectsintegrationservice",
            },
            {
              name: "Pinterest Ads Management",
              href: "/social-media-advertising/printerestadsmanagmentservices",
            },
          ],
        },
      ],
    },
  },
  // {
  //   name: "LOCAL",
  //   href: "/local",
  //   layout: "promotional", // Changed from "simple" to "promotional"
  //   dropdown: {
  //     promotional: {
  //       title: "Dominate Local Search",
  //       subtitle:
  //         "Get found by customers in your area with our proven local SEO strategies",
  //       cta: {
  //         text: "Get Local SEO Audit",
  //         href: "/coming-soon",
  //       },
  //       features: [
  //         "✓ Google My Business optimization",
  //         "✓ Local citation building",
  //         "✓ Review management included",
  //       ],
  //     },
  //     columns: [
  //       {
  //         title: "Local SEO Services",
  //         links: [
  //           { name: "Google My Business", href: "/coming-soon" },
  //           { name: "Local Citations", href: "/coming-soon" },
  //           { name: "Review Management", href: "/coming-soon" },
  //           { name: "Local Content Strategy", href: "/coming-soon" },
  //         ],
  //       },
  //       {
  //         title: "Location Marketing",
  //         links: [
  //           { name: "City Landing Pages", href: "/coming-soon" },
  //           { name: "Service Area Pages", href: "/coming-soon" },
  //           { name: "Local Link Building", href: "/coming-soon" },
  //           { name: "Local PPC Campaigns", href: "/coming-soon" },
  //         ],
  //       },
  //     ],
  //   },
  // },
  {
    name: "RESULTS",
    href: "/results",
    layout: "image-columns", // Columns with images
    dropdown: {
      columns: [
        {
          title: "Case Studies",
          image: "/placeholder.svg?height=120&width=200",
          links: [
            {
              name: "E-commerce Success",
              href: "//coming-soon",
              metric: "300% ROI increase",
            },
            {
              name: "Local Business Growth",
              href: "/coming-soon",
              metric: "150% more leads",
            },
            {
              name: "SaaS Marketing",
              href: "/coming-soon",
              metric: "250% user growth",
            },
          ],
        },
        {
          title: "Client Success",
          image: "/placeholder.svg?height=120&width=200",
          links: [
            {
              name: "Client Reviews",
              href: "/coming-soon",
              metric: "4.9/5 rating",
            },
            {
              name: "Success Stories",
              href: "/coming-soon",
              metric: "500+ clients",
            },
            {
              name: "Industry Awards",
              href: "/coming-soon",
              metric: "15+ awards",
            },
          ],
        },
        {
          title: "Performance",
          image: "/placeholder.svg?height=120&width=200",
          links: [
            {
              name: "ROI Reports",
              href: "/coming-soon",
              metric: "Average 280% ROI",
            },
            {
              name: "Traffic Growth",
              href: "/coming-soon",
              metric: "400% increase",
            },
            {
              name: "Conversion Rates",
              href: "/coming-soon",
              metric: "85% improvement",
            },
          ],
        },
      ],
    },
  },
  {
    name: "ABOUT",
    href: "/about-us",
    layout: "simple", // Simple list like LOCAL
    // dropdown: {
    //   links: [
    //     { name: "Our Story", href: "/coming-soon" },
    //     { name: "Our Team", href: "/coming-soon" },
    //     { name: "Careers", href: "/coming-soon" },
    //     { name: "Culture & Values", href: "/coming-soon" },
    //     { name: "Blog", href: "/all-blogs" },
    //     // { name: "Contact Us", href: "/contact-us" },
    //   ],
    // },
  },
  { name: "BLOG", href: "/all-blogs" },
  {
    name: "CONTACT",
    href: "/contact-us",
  },
];

// Desktop Navigation Item Component
const DesktopNavItem = ({ item }) => {
  if (!item.dropdown) {
    return (
      <Link
        to={item.href}
        className="flex items-center px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-100 rounded-md transition-colors duration-200"
      >
        {item.name}
      </Link>
    );
  }

  const renderDropdownContent = () => {
    switch (item.layout) {
      case "promotional":
        return (
          <div className="mx-auto grid grid-cols-3 gap-8">
            {/* Left promotional section */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {item.dropdown.promotional.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {item.dropdown.promotional.subtitle}
              </p>
              <div className="space-y-2 mb-4">
                {item.dropdown.promotional.features.map((feature, index) => (
                  <p key={index} className="text-sm text-gray-700">
                    {feature}
                  </p>
                ))}
              </div>
              <Link
                to={item.dropdown.promotional.cta.href}
                className="inline-flex items-center px-4 py-2 bg-[#04622E] text-white rounded-md hover:bg-black transition-colors duration-200 text-sm font-medium"
              >
                {item.dropdown.promotional.cta.text}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            {/* Right columns */}
            <div className="col-span-2 grid grid-cols-3 gap-8">
              {item.dropdown.columns.map((column, columnIndex) => (
                <div key={columnIndex}>
                  <DropdownMenuLabel className="text-lg font-semibold text-gray-900 mb-4">
                    <Link to={column.url}>{column.title}</Link>
                  </DropdownMenuLabel>
                  <div className="space-y-1">
                    {column.links.map((link, linkIndex) => (
                      <DropdownMenuItem key={linkIndex} asChild>
                        <Link
                          to={link.href}
                          className="text-gray-600 hover:text-blue-600 transition-colors duration-200 block py-2 px-2 rounded cursor-pointer"
                        >
                          {link.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "simple":
        return (
          <div className="w-64">
            <div className="space-y-1">
              {item.dropdown.links.map((link, linkIndex) => (
                <DropdownMenuItem key={linkIndex} asChild>
                  <Link
                    to={link.href}
                    className="text-gray-600 hover:text-blue-600 transition-colors duration-200 block py-2 px-3 rounded cursor-pointer"
                  >
                    {link.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </div>
          </div>
        );

      case "image-columns":
        return (
          <div className="grid grid-cols-3 gap-8">
            {item.dropdown.columns.map((column, columnIndex) => (
              <div key={columnIndex} className="text-center">
                <img
                  src={column.image || "/placeholder.svg"}
                  alt={column.title}
                  className="w-full h-24 object-cover rounded-lg mb-4"
                />
                <DropdownMenuLabel className="text-lg font-semibold text-gray-900 mb-4">
                  {column.title}
                </DropdownMenuLabel>
                <div className="space-y-2">
                  {column.links.map((link, linkIndex) => (
                    <DropdownMenuItem key={linkIndex} asChild>
                      <Link
                        to={link.href}
                        className="text-gray-600 hover:text-blue-600 transition-colors duration-200 block py-2 px-2 rounded cursor-pointer group"
                      >
                        <div className="flex flex-col">
                          <span>{link.name}</span>
                          {link.metric && (
                            <span className="text-xs text-green-600 font-medium flex items-center justify-center mt-1">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              {link.metric}
                            </span>
                          )}
                        </div>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <DropdownMenu className="w-screen">
      <DropdownMenuTrigger asChild>
        <div className="flex items-center px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-100 rounded-md transition-colors duration-200 cursor-pointer group">
          {item.name}
          <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className={`mx-auto p-8 ${item.layout === "simple" ? "w-auto" : "w-screen"
          }`}
        align="start"
        sideOffset={0}
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        {renderDropdownContent()}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

// Search Component
// const SearchComponent = () => {
//   const [isSearchOpen, setIsSearchOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (searchQuery.trim()) {
//       // Handle search functionality here
//       console.log("Searching for:", searchQuery);
//       // You can redirect to search results page or perform search
//       window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
//     }
//   };

//   return (
//     <div className="relative">
//       {/* Search Button - Always visible */}
//       <button
//         onClick={() => setIsSearchOpen(!isSearchOpen)}
//         className="flex items-center justify-center w-10 h-10 bg-primary hover:bg-primary/90 cursor-pointer text-white rounded-full transition-colors duration-200"
//       >
//         <Search className="h-5 w-5" />
//       </button>

//       {/* Search Input - Appears below button */}
//       {isSearchOpen && (
//         <div className="absolute top-12 right-0 z-50 bg-white shadow-lg rounded-md border border-gray-200 p-2">
//           <form onSubmit={handleSearch} className="flex items-center">
//             <div className="relative">
//               <input
//                 type="text"
//                 placeholder="Search this website"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-64 px-4 py-2 pr-12 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
//                 autoFocus
//                 onBlur={() => {
//                   // Close search if clicking outside and no query
//                   setTimeout(() => {
//                     if (!searchQuery.trim()) {
//                       setIsSearchOpen(false);
//                     }
//                   }, 150);
//                 }}
//               />
//               <button
//                 type="submit"
//                 className="absolute right-1 top-1 bottom-1 px-3 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors duration-200"
//               >
//                 <Search className="h-4 w-4" />
//               </button>
//             </div>
//           </form>
//         </div>
//       )}
//     </div>
//   );
// };

// Mobile Navigation Item Component
const MobileNavItem = ({ item, isOpen, onToggle, closeMenu }) => {
  return (
    <div className="border-b border-gray-200">
      {item.dropdown ? (
        <>
          <button
            onClick={onToggle}
            className="flex items-center justify-between w-full px-4 py-3 text-left text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200"
          >
            <span className="font-medium">{item.name}</span>
            <ChevronRight
              className={`h-5 w-5 transition-transform duration-200 ${isOpen ? "rotate-90" : ""
                }`}
            />
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
              }`}
          >
            <div className="bg-gray-50 px-4 py-2">
              {item.layout === "simple" ? (
                <ul className="space-y-1">
                  {item.dropdown.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        onClick={closeMenu}
                        to={link.href}
                        className="text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200 block py-1 pl-2"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : item.layout === "promotional" ? (
                <>
                  {/* Promotional section for mobile */}
                  <div className="mb-4 p-3 bg-blue-50 rounded">
                    <h4 className="text-sm font-semibold text-gray-900 mb-1">
                      {item.dropdown.promotional.title}
                    </h4>
                    <p className="text-xs text-gray-600 mb-2">
                      {item.dropdown.promotional.subtitle}
                    </p>
                    <Link
                      to={item.dropdown.promotional.cta.href}
                      className="text-xs text-blue-600 font-medium"
                    >
                      {item.dropdown.promotional.cta.text} →
                    </Link>
                  </div>
                  {item.dropdown.columns.map((column, columnIndex) => (
                    <div key={columnIndex} className="mb-4 last:mb-0">
                      <Link onClick={closeMenu} to={column.url} className="text-sm font-semibold text-gray-900 mb-2">
                        {column.title}
                      </Link>
                      <ul className="space-y-1">
                        {column.links.map((link, linkIndex) => (
                          <li key={linkIndex}>
                            <Link
                              onClick={closeMenu}
                              to={link.href}
                              className="text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200 block py-1 pl-2"
                            >
                              {link.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </>
              ) : (
                item.dropdown.columns.map((column, columnIndex) => (
                  <div key={columnIndex} className="mb-4 last:mb-0">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">
                      {column.title}
                    </h4>
                    <ul className="space-y-1">
                      {column.links.map((link, linkIndex) => (
                        <li key={linkIndex}>
                          <Link
                            onClick={closeMenu}
                            to={link.href}
                            className="text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200 block py-1 pl-2"
                          >
                            <div>
                              <span>{link.name}</span>
                              {link.metric && (
                                <span className="text-xs text-green-600 ml-2">
                                  ({link.metric})
                                </span>
                              )}
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      ) : (
        <Link
          onClick={closeMenu}
          to={item.href}
          className="block px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200 font-medium"
        >
          {item.name}
        </Link>
      )}
    </div>
  );
};

// Main Navigation Component
export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileDropdowns, setMobileDropdowns] = useState({});

  const toggleMobileDropdown = (index) => {
    setMobileDropdowns((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (!isMobileMenuOpen) {
      setMobileDropdowns({});
    }
  };
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-md static top-0 z-50">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center py-5">
          {/* Logo */}

          <Link to="/" className="h-full w-28 md:w-32">
            <img src="/logo.png" alt="ZAKAR IT SOLUTIONS LOGO" />
          </Link>

          {/* Desktop Navigation - Centered */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <div className="flex items-center space-x-1">
              {navItems.map((item, index) => (
                <DesktopNavItem key={index} item={item} />
              ))}
            </div>
          </div>

          {/* Right Side - Phone and Search */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Phone Number */}
            <a
              href="tel:843-353-6383"
              className="flex items-center text-primary hover:text-primary/90 transition-colors duration-200"
            >
              <Phone className="h-4 w-4 mr-2" />
              <span className="font-medium hidden lg:block">843-353-6383</span>
            </a>

            {/* Search Component */}
            {/* <SearchComponent /> */}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="text-gray-700 hover:text-blue-600 focus:outline-none focus:text-blue-600 transition-colors duration-200"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`md:hidden bg-white border-t border-gray-200 transition-all duration-300 ${isMobileMenuOpen
          ? "max-h-screen opacity-100"
          : "max-h-0 opacity-0 overflow-hidden"
          }`}
      >
        {/* Mobile Phone and Search */}
        <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between mb-3">
            <Link
              href="tel:843-353-6383"
              className="flex items-center text-green-600 hover:text-green-700 transition-colors duration-200"
            >
              <Phone className="h-4 w-4 mr-2" />
              <span className="font-medium">843-353-6383</span>
            </Link>
            {/* <SearchComponent /> */}
          </div>
        </div>

        <div className="py-2">
          {navItems.map((item, index) => (
            <MobileNavItem
              key={index}
              item={item}
              isOpen={mobileDropdowns[index]}
              onToggle={() => item.dropdown && toggleMobileDropdown(index)}
              closeMenu={closeMobileMenu}
            />
          ))}
        </div>
      </div>
    </nav>
  );
}
