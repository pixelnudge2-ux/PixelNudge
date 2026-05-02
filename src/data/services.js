import seo from "../assets/solutions/seo.jpg";
import webdev from "../assets/solutions/webdev.jpg";
import conversionrate from "../assets/solutions/conversionrate.jpg";
import metaads from "../assets/solutions/metaads.jpg";
import digmarketing from "../assets/solutions/digmarketing.jpg";
import ppcadvertising from "../assets/solutions/ppcadvertising.jpg";
import contentcreation from "../assets/solutions/contentcreation.jpg";
import contentstrategy from "../assets/solutions/contentstrategy.jpg";
import pertrac from "../assets/solutions/pertrac.jpg";
import socialmediamanagement from "../assets/solutions/socialmediamanagement.jpg";
import socialmediaopt from "../assets/solutions/socialmediaopt.jpg";

const services = [
  {
    title: "Search Engine Optimization (SEO)",
    slug: "seo",
    tagline: "Rank Higher. Get Found.",
    icon: "🔍",
    desc: "Boost your visibility and rank higher on search engines with proven, white-hat SEO strategies that drive organic traffic and long-term growth.",
    image: seo,
    points: [
      "In-depth keyword research",
      "On-page & off-page SEO",
      "Technical SEO audits",
      "Backlink strategy",
    ],
    featured: true,
    category: "Marketing",
  },
  {
    title: "Digital Marketing",
    slug: "digital-marketing",
    tagline: "Complete Growth Strategies",
    icon: "🚀",
    desc: "End-to-end digital growth strategies crafted to expand your reach, build your brand, and generate quality leads across every channel.",
    image: digmarketing,
    points: [
      "Campaign strategy & planning",
      "Lead generation funnels",
      "Brand growth & positioning",
      "Multi-channel execution",
    ],
    featured: true,
    category: "Marketing",
  },
  {
    title: "Custom Software Development",
    slug: "custom-software",
    tagline: "Built For Your Business",
    icon: "💻",
    desc: "Tailored software solutions designed around your unique workflows — from scalable web apps to enterprise-grade automation systems.",
    image: webdev,
    points: [
      "Scalable web & mobile apps",
      "Business automation tools",
      "Enterprise-grade systems",
      "API integrations",
    ],
    featured: true,
    category: "Development",
  },
  {
    title: "Conversion Rate Optimization (CRO)",
    slug: "cro",
    tagline: "Turn Visitors Into Customers",
    icon: "📈",
    desc: "Maximize every visit with data-driven CRO strategies that uncover friction, test what works, and turn more traffic into revenue.",
    image: conversionrate,
    points: [
      "A/B & multivariate testing",
      "UX & UI improvements",
      "Funnel optimization",
      "Heatmap analysis",
    ],
    featured: false,
    category: "Optimization",
  },
  {
    title: "Meta Ads",
    slug: "meta-ads",
    tagline: "Scroll-Stopping Campaigns",
    icon: "📱",
    desc: "High-performing Facebook & Instagram campaigns built to capture attention, engage your audience, and deliver measurable ROI.",
    image: metaads,
    points: [
      "Eye-catching ad creatives",
      "Precise audience targeting",
      "Retargeting & lookalikes",
      "ROI tracking & optimization",
    ],
    featured: true,
    category: "Paid Ads",
  },
  {
    title: "PPC Advertising",
    slug: "ppc",
    tagline: "Instant Traffic, Real Results",
    icon: "🎯",
    desc: "Drive qualified traffic and instant leads with expertly managed pay-per-click campaigns across Google, Bing, and more.",
    image: ppcadvertising,
    points: [
      "Google & Bing Ads",
      "Smart keyword bidding",
      "Conversion tracking",
      "Ad copy optimization",
    ],
    featured: false,
    category: "Paid Ads",
  },
  {
    title: "Social Media Optimization",
    slug: "smo",
    tagline: "Grow Organically",
    icon: "✨",
    desc: "Grow your presence the smart way with organic strategies that build genuine engagement and a loyal community around your brand.",
    image: socialmediaopt,
    points: [
      "Profile optimization",
      "Strategic content planning",
      "Engagement boosting",
      "Hashtag & trend research",
    ],
    featured: false,
    category: "Social",
  },
  {
    title: "Social Media Management",
    slug: "smm",
    tagline: "End-to-End Social Handling",
    icon: "📲",
    desc: "Full-service social media management — from daily posting and engagement to analytics and community growth, done for you.",
    image: socialmediamanagement,
    points: [
      "Daily content posting",
      "Performance analytics",
      "Community management",
      "Reputation monitoring",
    ],
    featured: true,
    category: "Social",
  },
  {
    title: "Content Creation",
    slug: "content-creation",
    tagline: "Content That Converts",
    icon: "🎨",
    desc: "Engaging, scroll-stopping content — from blogs and reels to graphics — crafted to connect with your audience and drive action.",
    image: contentcreation,
    points: [
      "Blogs & articles",
      "Reels & short-form video",
      "Branded graphics",
      "Copywriting",
    ],
    featured: false,
    category: "Content",
  },
  {
    title: "Content Strategy",
    slug: "content-strategy",
    tagline: "Plan For Long-Term Growth",
    icon: "🧠",
    desc: "Strategic content planning that aligns with your goals, builds authority, and fuels consistent long-term growth across every channel.",
    image: contentstrategy,
    points: [
      "Content calendar planning",
      "SEO-driven content",
      "Brand voice development",
      "Topic & keyword mapping",
    ],
    featured: false,
    category: "Content",
  },
  {
    title: "Performance Tracking",
    slug: "performance-tracking",
    tagline: "Measure. Optimize. Grow.",
    icon: "📊",
    desc: "Know exactly what's working with comprehensive analytics, custom reports, and continuous optimization to maximize every campaign.",
    image: pertrac,
    points: [
      "Advanced analytics setup",
      "Custom performance reports",
      "Continuous optimization",
      "KPI dashboards",
    ],
    featured: false,
    category: "Analytics",
  },
];

export default services;
