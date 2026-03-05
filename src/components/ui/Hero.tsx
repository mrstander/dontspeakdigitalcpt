'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { LogoTicker } from '@/components/ui/LogoTicker';

export function Hero() {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-0" />
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary via-background to-background z-0" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-4xl md:text-8xl  tracking-tighter mb-2"
                >
                    We Create <br></br><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">Digital Masterpieces</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-xl text-gray-400 max-w-2xl mx-auto mb-10"
                >
                    Your partner in getting online — we create professional websites, build powerful e-commerce stores, and set up easy product management so small businesses can grow with confidence
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Link href="/contact" className="px-2 py-2 bg-primary text-secondary rounded-sm  hover:bg-white transition-all transform hover:scale-105 flex items-center gap-2">
                        Start Your Project <ArrowRight size={14} />
                    </Link>
                    <Link href="/portfolio" className="px-2 py-2 border border-muted text-foreground rounded-sm hover:bg-muted transition-all bg-secondary/50 backdrop-blur-sm">
                        View Our Work
                    </Link>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                    className="mt-6"
                >
                    <LogoTicker />
                </motion.div>
            </div>

            {/* Decorative Elements */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
                className="absolute -top-1/2 -left-1/2 w-[200vh] h-[200vh] border border-muted/10 rounded-full z-0 pointer-events-none"
            />
        </section>
    );
}
