/**
 * Business details used across the whole site.
 * Anything set to null shows as a clearly labelled placeholder until you fill it in.
 */
export const site = {
  name: "Don’t Speak Digital",
  url: "https://www.dontspeakdigital.co.za",
  tagline: "Digital Solutions. eCommerce Expertise. Real Business Growth.",
  description:
    "We help South African businesses build, manage and grow successful online operations, from website development to eCommerce strategy and optimisation.",
  founder: "Gavin Stander",

  // The previous site listed gavin@donspeakdigital.co.za (missing "t"). Confirm this mailbox works.
  email: "gavin@dontspeakdigital.co.za",
  phone: "082 775 5116",
  phoneHref: "tel:+27827755116",
  hours: "Monday to Friday, 9am to 8pm",

  // Needed before launch
  legalName: null as string | null,
  registrationNumber: null as string | null,
  informationOfficer: null as string | null,
  founderPhoto: null as string | null, // e.g. "/images/gavin-stander.jpg"

  /**
   * Shows draft articles and case studies, labelled as drafts and hidden from search engines.
   * Set to false at launch to hide anything still marked "draft".
   */
  showDrafts: true,
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/our-work" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

/** The hero translator: industry jargon on one side, what it means for a business on the other. */
export const translations = [
  {
    term: "Conversion rate optimisation",
    jargon: "You need a conversion rate optimisation roadmap.",
    plain: "Let’s find out why people leave without buying, and fix that first.",
  },
  {
    term: "Digital merchandising",
    jargon: "Let’s elevate your digital merchandising.",
    plain: "Put the right products up front, like you would in a good shop window.",
  },
  {
    term: "Commercial trading",
    jargon: "We’ll align your commercial trading calendar.",
    plain: "Decide what to promote, when, and whether it still makes money after the discount.",
  },
  {
    term: "Systems integration",
    jargon: "You require end-to-end systems integration.",
    plain: "Get your store, stock and accounts to agree, so nobody retypes orders at night.",
  },
  {
    term: "Business intelligence",
    jargon: "We deliver actionable business intelligence.",
    plain: "One page that shows what sold, what you made on it and what needs attention.",
  },
];

export const approach = [
  { step: "01", title: "Discover", text: "We look at your business before your website: what you sell, who buys it, what it earns and where things get stuck." },
  { step: "02", title: "Strategise", text: "We agree on what matters most, what it should cost and how we’ll know it worked. You get a plan you can question." },
  { step: "03", title: "Execute", text: "We design, build, fix or manage, in clear stages, with one person who knows the full picture." },
  { step: "04", title: "Optimise", text: "Once it’s live, we watch how customers and numbers respond, then improve what the evidence points to." },
];

/** Gavin’s employment history. These companies are NOT agency clients. */
export const experience = [
  {
    company: "Levi’s South Africa",
    role: "eCommerce Manager",
    summary: "Managed the Levi’s South Africa online store, balancing sales, margin, stock and customer experience.",
    areas: ["Commercial trading", "Shopify platform management", "Digital merchandising", "Promotional planning", "Conversion optimisation", "Inventory management", "Agency and stakeholder management"],
    lesson: "A busy sales day is only a good one if the stock, the margin and the delivery promise hold up too.",
  },
  {
    company: "PUMA South Africa",
    role: "eCommerce Operations Manager",
    summary: "Worked across the daily operations behind a large retail brand’s online store, from campaigns to reporting.",
    areas: ["Platform operations", "Digital merchandising", "Website optimisation", "Campaign execution", "Performance reporting", "Cross-functional collaboration"],
    lesson: "Most online problems customers notice begin somewhere they can’t see.",
  },
  {
    company: "Toy Kingdom",
    role: "WordPress Developer",
    summary: "Developed and maintained websites associated with Toy Kingdom, Build-A-Bear, Hamleys and Bricks n Blocks.",
    areas: ["WordPress and WooCommerce", "Website maintenance", "Hosting management", "UX/UI improvements", "Website performance", "Technical troubleshooting"],
    lesson: "A store has to be easy to run as well as good to look at.",
  },
];

export const experienceNote =
  "These roles were part of Gavin’s own career as an employee. The companies are not clients of Don’t Speak Digital, and their work isn’t presented as ours.";

export const tools = ["Shopify", "Shopify Plus", "WordPress", "WooCommerce", "Elementor", "Divi", "Figma", "Power BI", "Excel", "Google Analytics", "Google Ads", "Meta Ads", "Klaviyo", "SAP", "Stock2Shop"];
