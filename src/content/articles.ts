import { site } from "./site";

export const categories = ["eCommerce Strategy", "Shopify", "Website Development", "Digital Merchandising", "Business Intelligence", "AI & Automation", "Conversion Optimisation"] as const;

export type Block =
  | { h2: string }
  | { p: string }
  | { list: string[] }
  | { table: { caption: string; head: string[]; rows: string[][] } };

export type Article = {
  slug: string;
  title: string;
  category: (typeof categories)[number];
  excerpt: string;
  status: "draft" | "published";
  date: string | null; // "2027-01-15" once published
  body: Block[];
};

export const articles: Article[] = [
  {
    slug: "why-an-online-store-isnt-enough",
    title: "Why Having an Online Store Isn’t Enough",
    category: "eCommerce Strategy",
    excerpt: "Launching a store is like getting the keys to a shop. The work that decides whether it succeeds starts the next morning.",
    status: "draft",
    date: null,
    body: [
      { p: "Getting an online store live feels like the finish line. The design is approved, the products are loaded, the first test order goes through. Then a week passes and it’s very quiet." },
      { p: "Nothing is necessarily broken. A store gives people a place to buy from you. It doesn’t give them a reason to visit, help them choose, or make sure you earn something when they do. That takes regular work, and it helps to know what the work is before you launch." },
      { h2: "Someone has to run the shop" },
      { p: "In a physical store, somebody opens up, moves the slow stock, puts the new range near the door and notices when the card machine is down. Online stores need the same attention, but it’s easier to miss because nobody is standing there." },
      { p: "Give one person clear responsibility for the store, even if it’s only a few hours a week. A useful weekly routine looks like this:" },
      { list: ["Place a test order, or at least walk through to payment on your phone.", "Check that your best sellers are in stock in the sizes and colours people want.", "Look at what customers searched for and didn’t find.", "Refresh the homepage so it reflects what you want to sell this week.", "Read every customer query and ask which page should have answered it."] },
      { h2: "The promise continues after checkout" },
      { p: "Customers judge the whole experience, not only the website. If an item shows as available but isn’t, a beautiful product page has just created a refund and a disappointed customer. Stock accuracy, delivery times and returns belong in the same conversation as design." },
      { h2: "Traffic magnifies what’s already there" },
      { p: "Advertising brings more people to the store you have. If delivery costs only appear at the last step, or the size guide is missing, you’ll pay for more people to discover that. Fix the obvious gaps first, then spend." },
      { h2: "Where to start" },
      { p: "Pick the one question you can’t answer today. Which products make you the most profit? Where do people leave? How many orders arrive late? The question that makes you uncomfortable is usually the right place to begin." },
    ],
  },
  {
    slug: "sales-vs-profitability-in-ecommerce",
    title: "Understanding the Difference Between Sales and Profitability in eCommerce",
    category: "Business Intelligence",
    excerpt: "A 20% discount can take away far more than 20% of what you earn on an order. Here’s the arithmetic, step by step.",
    status: "draft",
    date: null,
    body: [
      { p: "Sales figures are easy to celebrate. They’re large, they arrive daily and they usually go up when you run a promotion. Profit is quieter, and it often moves the other way." },
      { h2: "One order, two outcomes" },
      { p: "Take a VAT-registered store selling a product for R1 000 including 15% VAT. It costs R450 excluding VAT to buy. Now run a 20% promotion on the same item. The costs below are made up to show the method, so replace them with your own." },
      { table: { caption: "Illustrative example, costs excluding VAT", head: ["", "Full price", "20% off"], rows: [["Customer pays", "R1 000", "R800"], ["Sales excluding VAT", "R870", "R696"], ["Product cost", "R450", "R450"], ["Gross profit", "R420", "R246"], ["Delivery", "R80", "R80"], ["Payment fees", "R25", "R20"], ["Advertising per order", "R120", "R120"], ["Left over", "R195", "R26"]] } },
      { p: "The customer paid 20% less, but the amount left over fell by about 87%. In this example you’d need between seven and eight discounted orders to earn what one full-price order did. And that’s before salaries, rent, software and returns." },
      { h2: "Why the sales report hides this" },
      { p: "Most store dashboards lead with revenue and orders. Product cost is often missing or out of date, and delivery and advertising sit in other systems. The promotion looks like a success because the only number on the screen went up." },
      { h2: "What to track instead" },
      { list: ["Gross profit in rand, next to sales, every week.", "Profit left per order after delivery, payment fees and advertising.", "The share of sales made at a discount.", "Returns by product, because a popular item that keeps coming back may cost you money."] },
      { h2: "Discounts still have a place" },
      { p: "Clearing old stock can be the right decision, even at a thin margin, because cash tied up on a shelf has a cost too. The point is to choose it deliberately. Before the next promotion, work out how many extra orders it needs to break even, and ask whether that’s realistic." },
    ],
  },
  {
    slug: "improve-shopify-customer-experience",
    title: "Five Ways to Improve Your Shopify Store’s Customer Experience",
    category: "Shopify",
    excerpt: "Five practical checks you can do this week, starting with the phone in your pocket.",
    status: "draft",
    date: null,
    body: [
      { p: "You don’t need a redesign to make your store easier to buy from. Start with these five checks, and do them on a phone using mobile data, not on the office Wi-Fi." },
      { h2: "1. Show delivery costs and times early" },
      { p: "Nobody likes a surprise at checkout. Put your delivery fee, free-delivery threshold and realistic delivery times on the product page. If outlying areas take longer, say so. A clear answer is better than an optimistic one." },
      { h2: "2. Make your search work with real language" },
      { p: "Look at your store’s search reports and note the terms that return nothing. Customers may search for “takkies” when your products say “sneakers”. Shopify’s Search & Discovery app lets you add synonyms, so both words lead to the same products." },
      { h2: "3. Use filters people care about" },
      { p: "Size, colour and price usually matter more than your internal range names. Filters depend on tidy product data, so check that sizes are written the same way across the catalogue. “L”, “Large” and “Lge” shouldn’t be three options." },
      { h2: "4. Answer the last question before “Add to cart”" },
      { p: "Every product has one doubt that stops the sale. Will it fit? Is it compatible? Can I return it? Read your customer queries, find that question and answer it near the button, not at the bottom of a policy page." },
      { h2: "5. Take care of out-of-stock products" },
      { p: "Don’t leave people at a dead end. Move sold-out items lower in collections, suggest a close alternative and offer a back-in-stock notification if you’re sure the product is returning. If it’s gone for good, redirect the page to the most relevant collection." },
      { h2: "Change one thing at a time" },
      { p: "Write down what you changed and when. If you change five things on one day, you won’t know which one helped. Start with the problem that affects the most customers and work down the list." },
    ],
  },
];

export const visibleArticles = articles.filter((a) => a.status === "published" || site.showDrafts);

export const readingTime = (a: Article) => {
  const words = a.body.flatMap((b) => ("p" in b ? [b.p] : "h2" in b ? [b.h2] : "list" in b ? b.list : b.table.rows.flat())).join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};
