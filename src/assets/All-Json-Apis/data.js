import {
  TrendingUp,
  Search,
  Target,
  Palette,
  Zap,
  BarChart,
  Users,
  Globe,
  Award
} from 'lucide-react';

export const navItems = [
  { name: 'Services', hasDropdown: true, href: '#services' },
  { name: 'Local', href: '#local', hasDropdown: true },
  { name: 'Results', href: '#results', hasDropdown: true },
  { name: 'About', href: '/about-us', hasDropdown: true },
  { name: 'Learn', href: '#learn' },
  { name: 'Contact', href: '/contact-us' }
];

export const navDropdownCategories = {
  Services: [
    {
      title: "Digital Marketing",
      icon: TrendingUp,
      items: [
        { title: "Digital Marketing Strategy Development", href: "/digital-marketing-strategy" },
        { title: "Franchise Digital Marketing", href: "/franchise-digital-marketing" },
        { title: "Enterprise Digital Marketing", href: "/enterprise-digital-marketing" }
      ]
    },
    {
      title: "SEO Services",
      icon: Search,
      items: [
        { title: "Local SEO", href: "/local-seo" },
        { title: "Technical SEO", href: "/technical-seo" },
        { title: "E-commerce SEO", href: "/ecommerce-seo" }
      ]
    },
    {
      title: "PPC Advertising",
      icon: Target,
      items: [
        { title: "Google Ads", href: "/google-ads" },
        { title: "Facebook Ads", href: "/facebook-ads" },
        { title: "LinkedIn Ads", href: "/linkedin-ads" }
      ]
    },
    {
      title: "Web Design",
      icon: Palette,
      items: [
        { title: "Custom Web Design", href: "/web-design" },
        { title: "Landing Page Design", href: "/landing-page-design" },
        { title: "UI/UX Design", href: "/ui-ux-design" }
      ]
    },
    {
      title: "Web Development",
      icon: Zap,
      items: [
        { title: "WordPress Development", href: "/wordpress-development" },
        { title: "E-commerce Development", href: "/ecommerce-development" },
        { title: "API Integration", href: "/api-integration" }
      ]
    },
    {
      title: "Analytics & Reporting",
      icon: BarChart,
      items: [
        { title: "Google Analytics", href: "/google-analytics" },
        { title: "Conversion Tracking", href: "/conversion-tracking" },
        { title: "ROI Analysis", href: "/roi-analysis" }
      ]
    }
  ],

  Local: [
    {
      title: "Community Services",
      icon: Globe,
      items: [
        { title: "Local Events", href: "/local-events" },
        { title: "Local Business Support", href: "/local-business-support" }
      ]
    },
    {
      title: "Local SEO",
      icon: Search,
      items: [
        { title: "Google My Business", href: "/gmb-optimization" },
        { title: "Local Listings", href: "/local-listings" }
      ]
    }
  ],

  Results: [
    {
      title: "Case Studies",
      icon: Users,
      items: [
        { title: "E-commerce Growth Case", href: "/case-ecommerce" },
        { title: "Local SEO Impact", href: "/case-local-seo" }
      ]
    },
    {
      title: "Client Results",
      icon: Award,
      items: [
        { title: "ROI Improvement", href: "/roi-results" },
        { title: "Lead Generation", href: "/lead-gen-results" }
      ]
    }
  ],

  About: [
    {
      title: "Company",
      icon: Users,
      items: [
        { title: "Our Team", href: "/team" },
        { title: "Our Story", href: "/story" },
        { title: "Careers", href: "/careers" }
      ]
    },
    {
      title: "Culture",
      icon: Palette,
      items: [
        { title: "Values", href: "/values" },
        { title: "Work Environment", href: "/culture" }
      ]
    }
  ]
};
