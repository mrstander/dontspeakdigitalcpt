import { Compass, LayoutTemplate, Store, ChartNoAxesColumn, MousePointerClick, Mail, Tags, type LucideIcon } from "lucide-react";

export type Service = {
  slug: string;
  name: string;
  icon: LucideIcon;
  headline: string;
  description: string;
  deliverables: string[];
  benefits: string[];
  cta: string;
};

export const services: Service[] = [
  {
    slug: "ecommerce-consulting",
    name: "eCommerce Strategy & Consulting",
    icon: Compass,
    headline: "Know what to fix, what to grow and what to leave alone.",
    description:
      "For stores that are already trading but not performing the way they should. We look at your sales, margin, stock and customer journey together, then turn what we find into a practical plan.",
    deliverables: ["eCommerce business audits", "Commercial trading strategies", "Sales performance analysis", "Profitability analysis", "Conversion optimisation", "Promotional planning", "eCommerce growth planning"],
    benefits: ["Priorities ranked by commercial value", "Promotions planned with margin in mind", "An outside view from someone who has run online stores"],
    cta: "Talk through your store",
  },
  {
    slug: "website-development",
    name: "Website Design & Development",
    icon: LayoutTemplate,
    headline: "A website that works as hard as you do.",
    description:
      "Professional websites and online stores for businesses getting started or overdue for a rebuild. We choose the platform around how you work, and make sure you can run it once it’s live.",
    deliverables: ["WordPress development", "WooCommerce development", "Shopify websites", "Website redesigns", "Responsive design", "UX/UI improvements", "Website maintenance"],
    benefits: ["A credible online presence on every screen size", "Products and pages you can update yourself", "Support after launch, if you want it"],
    cta: "Plan your website",
  },
  {
    slug: "ecommerce-management",
    name: "eCommerce Management",
    icon: Store,
    headline: "An experienced eCommerce manager, without the full-time hire.",
    description:
      "Fractional management for businesses that need senior attention on the store every week but aren’t ready for a permanent role. We keep trading, content, stock and suppliers moving in the same direction.",
    deliverables: ["Fractional eCommerce management", "Digital merchandising", "Product catalogue management", "Promotional execution", "Agency coordination", "Operational oversight", "Performance monitoring"],
    benefits: ["One person accountable for the whole store", "Promotions that go live correctly and on time", "More of your own time back for the business"],
    cta: "Discuss fractional management",
  },
  {
    slug: "reporting",
    name: "Reporting & Business Intelligence",
    icon: ChartNoAxesColumn,
    headline: "See what sold, and what you actually made on it.",
    description:
      "Revenue is only the start of the story. We build reports that connect sales, gross profit and stock, so your weekly meeting is about decisions instead of whose spreadsheet is right.",
    deliverables: ["Shopify reporting", "Sales analysis", "Gross profit reporting", "Inventory reporting", "Performance insights", "Automated reporting solutions"],
    benefits: ["A shared set of numbers for the whole team", "Earlier warning on slow stock and thin margins", "Less time spent building the same report by hand"],
    cta: "Improve your reporting",
  },
  {
    slug: "optimisation",
    name: "Digital Experience & Optimisation",
    icon: MousePointerClick,
    headline: "Make it easier to find, choose and buy.",
    description:
      "Before you pay for more traffic, make the most of the visitors you have. We walk through your site the way a customer would, on a real phone, and fix the points where people give up.",
    deliverables: ["Customer journey reviews", "Website audits", "Navigation optimisation", "Product discovery", "Conversion rate optimisation", "Mobile experience improvements"],
    benefits: ["A clear list of issues, in order of importance", "A smoother path from landing page to checkout", "Better use of the marketing you already pay for"],
    cta: "Request a site review",
  },
  {
    slug: "email-marketing",
    name: "Email Marketing",
    icon: Mail,
    headline: "Give customers a good reason to come back.",
    description:
      "You’ve already done the hard work of earning a customer’s attention. We help you stay in touch with emails that are useful, well timed and sent only to people who agreed to hear from you.",
    deliverables: ["Email marketing strategy", "Campaign planning and calendars", "Newsletter design and copywriting", "Welcome and post-purchase emails", "Abandoned cart reminders", "Customer list segmentation", "Klaviyo setup and management", "Email performance reporting"],
    benefits: ["A way to reach customers without paying for every click", "Messages that match what people actually bought", "Results measured in orders, not only opens"],
    cta: "Plan your emails",
  },
];

/** The six cards on the homepage. The first two lead, one for each audience. */
export const homeServices = [
  { name: "eCommerce Consulting", icon: Compass, slug: "ecommerce-consulting", text: "An honest look at how your store trades, and a plan to improve sales without giving away the margin." },
  { name: "Website Design & Development", icon: LayoutTemplate, slug: "website-development", text: "Websites and online stores on WordPress, WooCommerce and Shopify, built so that you can run them." },
  { name: "eCommerce Management", icon: Store, slug: "ecommerce-management", text: "Experienced hands on your store each week, without a full-time hire." },
  { name: "Digital Merchandising", icon: Tags, slug: "ecommerce-management", text: "The right products, presented well, in the places customers look." },
  { name: "Reporting & Analytics", icon: ChartNoAxesColumn, slug: "reporting", text: "Sales, profit and stock in one clear view your team can trust." },
  { name: "Email Marketing", icon: Mail, slug: "email-marketing", text: "Useful, well-timed emails that bring customers back, sent to people who asked for them." },
];
