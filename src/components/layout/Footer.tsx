import Link from 'next/link';
import Image from 'next/image';

export function Footer() {
    return (
        <footer className="bg-secondary py-12 border-t border-muted">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-2">
                    <Link href="/" className="flex items-center mx-auto">
                        <Image
                            src="/images/dsd.png"
                            alt="Dont Speak Digital"
                            width={120}
                            height={45}
                            priority
                        />
                    </Link>
                    <p className="mt-4 text-gray-400 max-w-sm">
                        We specialize in web design, ecommerce, and product uploading — partnering with small brands to launch online and scale with purpose.
                    </p>
                </div>

                <div>
                    <h3 className="font-bold text-lg mb-6 text-white">Services</h3>
                    <ul className="space-y-4 text-gray-400">
                        <li><Link href="/contact" className="hover:text-primary transition-colors">Web Design</Link></li>
                        <li><Link href="/contact" className="hover:text-primary transition-colors">Ecommerce</Link></li>
                        <li><Link href="/contact" className="hover:text-primary transition-colors">Product Uploading</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold text-lg mb-6 text-white">Connect</h3>
                    <ul className="space-y-4 text-gray-400">
                        <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                    </ul>
                </div>
            </div>
            <div className="container mx-auto px-6 mt-12 pt-8 border-t border-muted text-center text-gray-500 text-sm">
                © {new Date().getFullYear()} Dont Speak Digital. All rights reserved.
            </div>
        </footer>
    );
}
