'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="py-20 container mx-auto px-6">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-6xl font-bold mb-6">Get in Touch</h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    Ready to start your next project? We'd love to hear from you.
                </p>
            </div>

            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-secondary p-10 rounded-2xl border border-muted"
                >
                    <h2 className="text-2xl font-bold mb-8">
                        Contact Information
                    </h2>

                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="bg-muted p-3 rounded-lg">
                                <Mail className="text-primary w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Email Us</h3>
                                <p className="text-gray-400">gavinstander@mweb.co.za</p>
                                <p className="text-gray-400">gavin@donspeakdigital.co.za</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-muted p-3 rounded-lg">
                                <Phone className="text-primary w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Call Us</h3>
                                <p className="text-gray-400">082 7755116</p>
                                <p className="text-gray-400">Mon–Fri, 9am – 8pm</p>
                            </div>
                        </div>


                    </div>
                </motion.div>
            </div>
        </div>
    );
}
