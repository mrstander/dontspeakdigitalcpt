'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export const Quote = () => {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["0 1", "1.2 1"],
    });

    const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);

    return (
        <section ref={ref} className="py-8 md:py-8 bg-background relative overflow-hidden">

            <div className="container mx-auto px-6 relative z-10">
                <motion.div

                    className="max-w-4xl mx-auto text-center"
                >
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-medium leading-tight tracking-tight">
                        <span className="text-muted-foreground">We believe that </span>
                        <span className="text-foreground font-semibold">exceptional design</span>
                        <span className="text-muted-foreground"> transforms businesses, turning simple ideas into </span>
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-orange-300 to-primary font-bold">digital experiences</span>
                        <span className="text-muted-foreground"> that captivate, convert, and </span>
                        <span className="text-foreground font-semibold">inspire growth.</span>
                    </h2>
                </motion.div>
            </div>
        </section>
    );
};
