import { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
    title: 'Contact Us',
    description: 'Get in touch with Dont Speak Digital. We are ready to help you with your next web design or ecommerce project in South Africa.',
    openGraph: {
        title: 'Contact Us | Dont Speak Digital',
        description: 'Ready to start your next project? Contact Dont Speak Digital for expert web design and ecommerce solutions.',
    }
};

export default function ContactPage() {
    return <ContactClient />;
}
