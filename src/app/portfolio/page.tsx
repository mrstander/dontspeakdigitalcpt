import { Metadata } from 'next';
import PortfolioClient from './PortfolioClient';

export const metadata: Metadata = {
    title: 'Portfolio | Our Best Web Design & Ecommerce Work',
    description: 'Explore our portfolio of successful web design and ecommerce projects for South African brands including Cape Point Vineyards, Silva Villa, and more.',
    openGraph: {
        title: 'Portfolio | Our Best Web Design & Ecommerce Work',
        description: 'See how we helped brands like Cape Point Vineyards and Silva Villa scale online.',
    }
};

export default function PortfolioPage() {
    return <PortfolioClient />;
}
