import {
  FaGlobe,
  FaCode,
  FaShoppingCart,
  FaBullhorn,
  FaPalette,
  FaChartLine,
  FaWordpress,
  FaReact,
  FaLaravel,
  FaNodeJs,
} from "react-icons/fa";

import { SiFlutter, SiShopify } from "react-icons/si";

export const menuData = [
  {
    title: "Web & App Development",
    icon: FaGlobe,
    cards: [
      {
        title: "WordPress Development",
        icon: FaWordpress,
        desc: "Build fast, secure and SEO-friendly WordPress websites.",
      },
      {
        title: "Shopify Development",
        icon: SiShopify,
        desc: "Create modern Shopify stores with custom features.",
      },
      {
        title: "Laravel Development",
        icon: FaLaravel,
        desc: "Powerful Laravel applications for your business.",
      },
      {
        title: "Node.js Development",
        icon: FaNodeJs,
        desc: "Scalable backend APIs and web applications.",
      },
      {
        title: "React.js Development",
        icon: FaReact,
        desc: "Interactive and modern React web applications.",
      },
      {
        title: "Flutter Development",
        icon: SiFlutter,
        desc: "Cross-platform Android & iOS mobile applications.",
      },
    ],
  },

  {
    title: "Software Development",
    icon: FaCode,
    cards: [
      {
        title: "Custom Software",
        icon: FaCode,
        desc: "Software tailored to your business needs.",
      },
      {
        title: "Enterprise Solutions",
        icon: FaChartLine,
        desc: "Enterprise-grade scalable software solutions.",
      },
    ],
  },

  {
    title: "E-Commerce Solutions",
    icon: FaShoppingCart,
    cards: [
      {
        title: "WooCommerce",
        icon: FaWordpress,
        desc: "Professional WooCommerce store development.",
      },
      {
        title: "Shopify Store",
        icon: SiShopify,
        desc: "Modern Shopify ecommerce stores.",
      },
    ],
  },

  {
    title: "Digital Marketing",
    icon: FaBullhorn,
    cards: [
      {
        title: "SEO Services",
        icon: FaChartLine,
        desc: "Increase rankings with advanced SEO.",
      },
      {
        title: "Social Media Marketing",
        icon: FaBullhorn,
        desc: "Grow your audience across social platforms.",
      },
    ],
  },

  {
    title: "Branding & UI/UX",
    icon: FaPalette,
    cards: [
      {
        title: "Logo Design",
        icon: FaPalette,
        desc: "Creative logo and brand identity design.",
      },
      {
        title: "UI/UX Design",
        icon: FaPalette,
        desc: "Beautiful user experiences for web and mobile.",
      },
    ],
  },

  {
    title: "Business Growth",
    icon: FaChartLine,
    cards: [
      {
        title: "Business Strategy",
        icon: FaChartLine,
        desc: "Helping startups and businesses grow faster.",
      },
      {
        title: "Consultation",
        icon: FaChartLine,
        desc: "Professional business consulting services.",
      },
    ],
  },
];
