'use client';

import { motion } from 'framer-motion';
import { Code2, ShoppingCart, Share2, TrendingUp } from 'lucide-react';

const services = [
    {
        icon: Code2,
        title: 'Web Development',
        description: 'Custom websites and web applications built with modern technologies. From landing pages to complex platforms, we create digital experiences that perform.',
    },
    {
        icon: ShoppingCart,
        title: 'Ecommerce Solution',
        description: 'Complete online store solutions on Shopify, WooCommerce, or custom platforms. We handle everything from setup to optimization for maximum conversions.',
    },
    {
        icon: Share2,
        title: 'Social Media',
        description: 'Strategic social media management and content creation. Build your brand presence and engage your audience across all major platforms.',
    },
    {
        icon: TrendingUp,
        title: 'Paid Media Services',
        description: 'Data-driven advertising campaigns across Google, Meta, and other platforms. Maximize ROI with targeted strategies and continuous optimization.',
    },
];

export function Services() {
    return (
        <section className="py-24 md:py-32 bg-background">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold tracking-tighter mb-4"
                    >
                        Our Services
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg max-w-2xl mx-auto"
                    >
                        Comprehensive digital solutions to grow your business
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative p-8 md:p-10 border border-muted/30 rounded-2xl bg-muted/5 hover:bg-muted/10 hover:border-muted/50 transition-all duration-300 group cursor-pointer"
                        >
                            <div className="relative">
                                <div className="w-12 h-12 rounded-xl border border-muted/30 flex items-center justify-center mb-6 group-hover:border-muted/50 transition-colors duration-300">
                                    <service.icon className="w-6 h-6 text-foreground/70" />
                                </div>

                                <h3 className="text-2xl font-bold mb-3 tracking-tight">
                                    {service.title}
                                </h3>

                                <p className="text-muted-foreground leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
