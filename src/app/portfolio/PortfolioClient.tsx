'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const projects = [
    {
        id: 1,
        title: 'Cape Point Vineyards',
        category: 'Full Solution',
        url: 'https://cpv.co.za/',
        description: 'Complete digital solution for a premium vineyard',
        gradient: 'from-purple-900/50 to-black',
    },
    {
        id: 2,
        title: 'Silva Villa',
        category: 'Hotel Website',
        url: 'https://www.silvavilla.co.za',
        description: 'Elegant hotel booking with Nightsbridge widget',
        gradient: 'from-blue-900/50 to-black',
    },
    {
        id: 3,
        title: 'Sigma Photo',
        category: 'In Development',
        url: 'https://www.sigmaphoto.co.za',
        description: 'Photography portfolio and booking platform',
        gradient: 'from-cyan-900/50 to-black',
    },
    {
        id: 4,
        title: 'Fly Safari Skies',
        category: 'Landing Page & Backend System',
        url: 'https://flysafariskies.com/',
        description: 'Safari booking platform with custom backend',
        gradient: 'from-emerald-900/50 to-black',
    },
    {
        id: 5,
        title: 'Anine Now',
        category: 'Shopify E-commerce',
        url: 'https://www.animenow.co.za',
        description: 'Print-on-demand Shopify store',
        gradient: 'from-pink-900/50 to-black',
    },
    {
        id: 6,
        title: 'Sense of Safari',
        category: 'WordPress Blog',
        url: 'https://www.senseofsafari.com/',
        description: 'Full-featured WordPress travel blog',
        gradient: 'from-orange-900/50 to-black',
    },
    {
        id: 7,
        title: 'Sound360',
        category: 'Nextjs Project',
        url: 'https://www.sound360.co.za/',
        description: 'Professional Event Solutions Across Cape Town',
        gradient: 'from-orange-900/50 to-black',
    },
    {
        id: 8,
        title: 'Sellhome',
        category: 'WordPress Project',
        url: 'https://www.sellhome.co.za/',
        description: 'Property Listing Website for a real estate company',
        gradient: 'from-orange-900/50 to-black',
    },
    {
        id: 9,
        title: 'Nama Sands',
        category: 'Nextjs Project',
        url: 'https://www.namasands.co.za/',
        description: 'Nama Sands is a luxury villa development in Cape Town, South Africa',
        gradient: 'from-orange-900/50 to-black',
    },
];

export default function PortfolioClient() {
    return (
        <div className="py-20 container mx-auto px-6">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Work</h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    A selection of projects that showcase our expertise across different platforms and industries.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {projects.map((project, index) => (
                    <motion.a
                        key={project.id}
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer border border-muted/30 hover:border-muted/50 transition-all duration-300"
                    >
                        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-transform duration-500 group-hover:scale-110`} />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-300" />

                        {/* Content */}
                        <div className="absolute inset-0 p-6 flex flex-col justify-between">
                            <div className="flex justify-end">
                                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <ExternalLink className="w-5 h-5 text-white" />
                                </div>
                            </div>

                            <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <p className="text-primary text-sm font-medium mb-2">{project.category}</p>
                                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                                    {project.description}
                                </p>
                            </div>
                        </div>
                    </motion.a>
                ))}
            </div>
        </div>
    );
}
