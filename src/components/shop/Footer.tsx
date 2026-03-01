import Link from 'next/link';
import { Home, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer style={{ backgroundColor: 'var(--color-bg-surface)', borderTop: '1px solid var(--color-border)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <Home className="w-7 h-7 text-primary" />
                            <span className="text-xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-heading)' }}>
                                <span className="text-gold-gradient">SHAANO</span>
                                <span className="text-text-muted ml-1">SHOUKAT</span>
                            </span>
                        </Link>
                        <p className="text-text-muted text-sm leading-relaxed mb-6">
                            Curating premium home decor since 2024. Discover handcrafted pieces that transform your living spaces into something extraordinary.
                        </p>
                        <div className="flex gap-4">
                            {['Instagram', 'Pinterest', 'Facebook'].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    className="w-10 h-10 rounded-full flex items-center justify-center text-text-muted hover:text-primary transition-all gold-glow"
                                    style={{ border: '1px solid var(--color-border)' }}
                                    aria-label={social}
                                >
                                    {social[0]}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-primary text-sm uppercase tracking-widest mb-6 font-semibold">Quick Links</h3>
                        <ul className="space-y-3">
                            {[
                                { label: 'Shop All', href: '/shop' },
                                { label: 'New Arrivals', href: '/new-arrivals' },
                                { label: 'Best Sellers', href: '/shop?sort=rating' },
                                { label: 'Design Inspiration', href: '/about' },
                                { label: 'Contact', href: '/contact' },
                            ].map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className="text-text-muted hover:text-primary transition-colors text-sm">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Shop by Room */}
                    <div>
                        <h3 className="text-primary text-sm uppercase tracking-widest mb-6 font-semibold">Shop by Room</h3>
                        <ul className="space-y-3">
                            {[
                                { label: 'Living Room', href: '/shop?category=living-room' },
                                { label: 'Bedroom', href: '/shop?category=bedroom' },
                                { label: 'Kitchen & Dining', href: '/shop?category=kitchen-dining' },
                                { label: 'Bathroom', href: '/shop?category=bathroom' },
                                { label: 'Outdoor', href: '/shop?category=outdoor' },
                            ].map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className="text-text-muted hover:text-primary transition-colors text-sm">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-primary text-sm uppercase tracking-widest mb-6 font-semibold">Contact Us</h3>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-primary mt-1 shrink-0" />
                                <p className="text-text-muted text-sm">123 Design Avenue, Premium District, India 400001</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-primary shrink-0" />
                                <p className="text-text-muted text-sm">+91 98765 43210</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-primary shrink-0" />
                                <p className="text-text-muted text-sm">hello@shaano-shoukat.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-16 pt-8" style={{ borderTop: '1px solid var(--color-border)' }}>
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-text-dim text-xs">&copy; {new Date().getFullYear()} Shaano Shoukat. All rights reserved.</p>
                        <div className="flex items-center gap-6">
                            {['Terms', 'Privacy', 'Cookies'].map((item) => (
                                <Link key={item} href={`/${item.toLowerCase()}`} className="text-text-dim hover:text-text-muted text-xs transition-colors">
                                    {item}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
