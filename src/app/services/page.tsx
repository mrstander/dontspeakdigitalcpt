import { Metadata } from 'next';
import { Services } from '@/components/ui/Services';

export const metadata: Metadata = {
    title: 'Services | Web Design, Ecommerce & Product Uploading',
    description: 'We offer comprehensive digital services including web design, WooCommerce and Shopify development, and product uploading for small brands.',
    openGraph: {
        title: 'Services | Web Design, Ecommerce & Product Uploading',
        description: 'Expert digital solutions tailored for small businesses in South Africa.',
    }
};

export default function ServicesPage() {
    return (
        <div className="pt-20">
            <Services />
        </div>
    );
}
