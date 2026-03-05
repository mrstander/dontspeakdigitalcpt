'use client';

import { motion } from 'framer-motion';
import {
    WordpressLogo,
    ShopifyLogo,
    SalesforceLogo,
    WoocommerceLogo,
    ElementorLogo,
    NextjsLogo
} from './Logos';

const logos = [
    { name: 'Wordpress', Component: WordpressLogo },
    { name: 'Shopify', Component: ShopifyLogo },
    { name: 'Salesforce', Component: SalesforceLogo },
    { name: 'Woocommerce', Component: WoocommerceLogo },
    { name: 'Elementor', Component: ElementorLogo },
    { name: 'Nextjs', Component: NextjsLogo },
];

export function LogoTicker() {
    return (
        <section className="py-20 md:py-24 overflow-hidden w-full max-w-5xl mx-auto">
            <div className="container mx-auto px-4 mb-8 text-center">
                <p className="text-gray-500 text-sm font-medium tracking-widest uppercase">
                    Our Partners
                </p>
            </div>

            <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black,transparent)]">
                <motion.div
                    initial={{ x: 0 }}
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 30,
                        ease: "linear",
                        repeat: Infinity,
                    }}
                    className="flex flex-none gap-20 pr-20 items-center"
                >
                    {[...logos, ...logos].map((logo, index) => (
                        <div key={`${logo.name}-${index}`} className="flex items-center justify-center gap-4 group cursor-pointer">
                            <logo.Component className="h-8 w-auto text-gray-400 group-hover:text-white transition-colors duration-300" />
                            <span className="text-xl font-medium text-gray-400 group-hover:text-white transition-colors duration-300">
                                {logo.name}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
