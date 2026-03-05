import type { Metadata } from "next";
import Script from "next/script";
import { Hero } from "@/components/ui/Hero";
import { Quote } from "@/components/ui/Quote";
import { Services } from "@/components/ui/Services";

export const metadata: Metadata = {
  title:
    "Web Design & Ecommerce Agency in South Africa | Helping Small Brands Get Online",
  description:
    "We specialize in web design, ecommerce development, and product uploading services. Helping small brands in South Africa launch, grow, and scale online.",
  keywords: [
    "web design South Africa",
    "ecommerce development",
    "Shopify development",
    "WooCommerce development",
    "product uploading services",
    "small business websites",
  ],
  openGraph: {
    title:
      "Web Design & Ecommerce Agency in South Africa",
    description:
      "We build websites, launch ecommerce stores, and help small brands grow online.",
    url: "https://www.dontspeakdigital.co.za",
    siteName: "Dont Speak Digital",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      {/* Structured Data for Google */}
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Your Brand Name",
            url: "https://yourdomain.com",
            description:
              "Web design and ecommerce agency helping small brands get online in South Africa.",
            areaServed: "South Africa",
            serviceType: [
              "Web Design",
              "Ecommerce Development",
              "Product Uploading Services",
            ],
          }),
        }}
      />

      <div className="flex flex-col">

        {/* EXISTING COMPONENTS */}
        <Hero />
        <Quote />
        <Services />

        {/* CALL TO ACTION */}
        <section className="py-24 bg-primary text-background text-center">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tighter">
              Ready to Scale Your Business?
            </h2>
            <p className="max-w-2xl mx-auto text-xl mb-10 font-medium opacity-90">
              Let’s build something extraordinary together. Contact us today for
              a free consultation.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
