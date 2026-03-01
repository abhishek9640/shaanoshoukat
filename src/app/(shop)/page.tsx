'use client';

import Link from 'next/link';
import { ArrowRight, Star, Truck, Shield, RotateCcw, Sparkles, ChevronRight, Palette } from 'lucide-react';
import { useEffect, useState } from 'react';
import ProductCard from '@/components/shop/ProductCard';
import { Product, Category, CMSBlock } from '@/types';

// Demo products — Home Decor
const demoProducts: Product[] = [
    {
        _id: '1', name: 'Handwoven Jute Rug', slug: 'handwoven-jute-rug', description: 'Artisan-crafted jute area rug with intricate weave pattern',
        price: 8999, comparePrice: 12999, images: [], category: { _id: '1', name: 'Living Room', slug: 'living-room', isActive: true, order: 0 },
        stock: 15, sku: 'HJR-001', featured: true, isActive: true, tags: ['rug', 'jute', 'handwoven'], ratings: 4.8, numReviews: 42,
    },
    {
        _id: '2', name: 'Brass Table Lamp', slug: 'brass-table-lamp', description: 'Vintage-inspired solid brass lamp with linen shade',
        price: 6499, comparePrice: 8999, images: [], category: { _id: '4', name: 'Lighting', slug: 'lighting', isActive: true, order: 3 },
        stock: 22, sku: 'BTL-001', featured: true, isActive: true, tags: ['lamp', 'brass', 'lighting'], ratings: 4.9, numReviews: 67,
    },
    {
        _id: '3', name: 'Artisan Ceramic Vase', slug: 'artisan-ceramic-vase', description: 'Hand-painted ceramic vase with gold accent detailing',
        price: 3499, images: [], category: { _id: '1', name: 'Living Room', slug: 'living-room', isActive: true, order: 0 },
        stock: 30, sku: 'ACV-001', featured: true, isActive: true, tags: ['vase', 'ceramic', 'artisan'], ratings: 4.7, numReviews: 38,
    },
    {
        _id: '4', name: 'Velvet Cushion Set', slug: 'velvet-cushion-set', description: 'Set of 4 premium velvet throw cushions with gold piping',
        price: 4999, comparePrice: 6999, images: [], category: { _id: '2', name: 'Bedroom', slug: 'bedroom', isActive: true, order: 1 },
        stock: 18, sku: 'VCS-001', featured: true, isActive: true, tags: ['cushion', 'velvet', 'set'], ratings: 4.6, numReviews: 53,
    },
];

const demoCategories = [
    { name: 'Living Room', slug: 'living-room', icon: '🛋️', count: 86 },
    { name: 'Bedroom', slug: 'bedroom', icon: '🛏️', count: 54 },
    { name: 'Kitchen & Dining', slug: 'kitchen-dining', icon: '🍽️', count: 72 },
    { name: 'Lighting', slug: 'lighting', icon: '💡', count: 41 },
];

const testimonials = [
    { name: 'Ananya Mehta', role: 'Interior Designer', content: 'The craftsmanship of every piece is impeccable. My clients are always delighted with the selections from Shaano Shoukat.', rating: 5 },
    { name: 'Rohit Sharma', role: 'Architect', content: 'From statement lighting to subtle accents — they have exactly what you need to bring a space to life. Outstanding quality.', rating: 5 },
    { name: 'Priya Kapoor', role: 'Homeowner', content: 'Transformed our entire living room with just a few pieces. The brass lamp and jute rug are absolute showstoppers!', rating: 5 },
];

export default function HomePage() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div>
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center overflow-hidden">
                {/* Background image */}
                <div className="absolute inset-0">
                    <img src="/banners/hero-banner.png" alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(11,11,11,0.92) 0%, rgba(11,11,11,0.75) 50%, rgba(11,11,11,0.4) 100%)' }} />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl">
                        <div className="flex items-center gap-2 mb-6 animate-fade-in">
                            <Sparkles className="w-4 h-4 text-primary" />
                            <span className="text-primary text-sm uppercase tracking-[0.3em] font-medium">New Collection 2026</span>
                        </div>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-in" style={{ fontFamily: 'var(--font-heading)', animationDelay: '0.1s' }}>
                            Elevate Your
                            <br />
                            <span className="text-gold-gradient">Living</span>
                            <br />
                            Spaces
                        </h1>

                        <p className="text-text-muted text-lg sm:text-xl max-w-xl mb-10 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
                            Handcrafted home decor that tells a story. From artisan ceramics to designer lighting — each piece is curated to transform your home into a sanctuary.
                        </p>

                        <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                            <Link
                                href="/shop"
                                className="inline-flex items-center gap-3 px-8 py-4 rounded-lg text-bg font-semibold text-sm uppercase tracking-wider transition-all hover:scale-105 hover:shadow-2xl"
                                style={{ background: 'var(--gradient-gold)' }}
                            >
                                Explore Collection
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                href="/categories"
                                className="inline-flex items-center gap-3 px-8 py-4 rounded-lg font-medium text-sm uppercase tracking-wider text-primary transition-all hover:bg-bg-surface gold-border"
                            >
                                Shop by Room
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="flex gap-12 mt-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                            {[
                                { value: '1500+', label: 'Decor Pieces' },
                                { value: '10K+', label: 'Happy Homes' },
                                { value: '4.9★', label: 'Rating' },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <p className="text-2xl font-bold text-primary" style={{ fontFamily: 'var(--font-heading)' }}>{stat.value}</p>
                                    <p className="text-text-dim text-xs uppercase tracking-wider mt-1">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Bar */}
            <section className="py-6" style={{ backgroundColor: 'var(--color-bg-surface)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { icon: Truck, label: 'Free Shipping', desc: 'Orders above ₹1,999' },
                            { icon: Shield, label: 'Secure Payment', desc: '100% Protected' },
                            { icon: RotateCcw, label: 'Easy Returns', desc: '30-Day Policy' },
                            { icon: Palette, label: 'Artisan Crafted', desc: 'Handpicked Pieces' },
                        ].map(({ icon: Icon, label, desc }) => (
                            <div key={label} className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(212,175,55,0.1)' }}>
                                    <Icon className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-text text-sm font-medium">{label}</p>
                                    <p className="text-text-dim text-xs">{desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-end justify-between mb-12">
                        <div>
                            <span className="text-primary text-sm uppercase tracking-[0.3em] font-medium">Curated Selection</span>
                            <h2 className="text-3xl sm:text-4xl font-bold mt-2" style={{ fontFamily: 'var(--font-heading)' }}>
                                Featured <span className="text-gold-gradient">Pieces</span>
                            </h2>
                        </div>
                        <Link href="/shop" className="hidden sm:flex items-center gap-2 text-primary hover:text-primary-light transition-colors text-sm uppercase tracking-wider">
                            View All <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {demoProducts.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>

                    <div className="text-center mt-8 sm:hidden">
                        <Link href="/shop" className="text-primary text-sm uppercase tracking-wider">View All Products →</Link>
                    </div>
                </div>
            </section>

            {/* Category Highlights */}
            <section className="py-20" style={{ backgroundColor: 'var(--color-bg-surface)' }}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <span className="text-primary text-sm uppercase tracking-[0.3em] font-medium">Shop by</span>
                        <h2 className="text-3xl sm:text-4xl font-bold mt-2" style={{ fontFamily: 'var(--font-heading)' }}>
                            Room <span className="text-gold-gradient">Collections</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {demoCategories.map((cat) => (
                            <Link
                                key={cat.slug}
                                href={`/shop?category=${cat.slug}`}
                                className="group relative rounded-xl p-8 text-center transition-all duration-500 gold-glow"
                                style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}
                            >
                                <div className="text-4xl mb-4">{cat.icon}</div>
                                <h3 className="text-text font-semibold mb-1 group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
                                    {cat.name}
                                </h3>
                                <p className="text-text-dim text-sm">{cat.count} Products</p>
                                <div className="mt-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                    <ChevronRight className="w-5 h-5 mx-auto" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Promotional Banner */}
            <section className="py-20 relative overflow-hidden">
                <div className="absolute inset-0" style={{
                    background: 'linear-gradient(135deg, rgba(212,175,55,0.05) 0%, rgba(11,11,11,1) 50%, rgba(212,175,55,0.08) 100%)',
                }} />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        <div className="flex-1">
                            <span className="text-primary text-sm uppercase tracking-[0.3em] font-medium">Limited Edition</span>
                            <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                                The <span className="text-gold-gradient">Artisan Home</span>
                                <br />Collection
                            </h2>
                            <p className="text-text-muted text-lg mb-8 max-w-md leading-relaxed">
                                Handcrafted by master artisans using traditional techniques. Each piece is one-of-a-kind — bringing soul and character to your living spaces.
                            </p>
                            <Link
                                href="/shop?tag=artisan"
                                className="inline-flex items-center gap-3 px-8 py-4 rounded-lg text-bg font-semibold text-sm uppercase tracking-wider transition-all hover:scale-105"
                                style={{ background: 'var(--gradient-gold)' }}
                            >
                                Shop Now <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                        <div className="flex-1 flex justify-center">
                            <div className="w-72 h-72 lg:w-96 lg:h-96 rounded-2xl overflow-hidden" style={{
                                border: '1px solid rgba(212,175,55,0.2)',
                                boxShadow: '0 0 60px rgba(212,175,55,0.1)',
                            }}>
                                <img src="/banners/artisan-collection.png" alt="Artisan Home Collection" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20" style={{ backgroundColor: 'var(--color-bg-surface)' }}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <span className="text-primary text-sm uppercase tracking-[0.3em] font-medium">Happy Homes</span>
                        <h2 className="text-3xl sm:text-4xl font-bold mt-2" style={{ fontFamily: 'var(--font-heading)' }}>
                            What Our <span className="text-gold-gradient">Clients</span> Say
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((t, i) => (
                            <div
                                key={i}
                                className="rounded-xl p-8 transition-all duration-500 gold-glow"
                                style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}
                            >
                                <div className="flex gap-1 mb-4">
                                    {[...Array(t.rating)].map((_, j) => (
                                        <Star key={j} className="w-4 h-4 text-primary fill-primary" />
                                    ))}
                                </div>
                                <p className="text-text-muted leading-relaxed mb-6 italic">&ldquo;{t.content}&rdquo;</p>
                                <div>
                                    <p className="text-text font-semibold">{t.name}</p>
                                    <p className="text-text-dim text-sm">{t.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-20">
                <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <Sparkles className="w-8 h-8 text-primary mx-auto mb-4" />
                    <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                        Join the <span className="text-gold-gradient">Design Circle</span>
                    </h2>
                    <p className="text-text-muted mb-8">
                        Get early access to new arrivals, design tips, and exclusive offers for your home.
                    </p>
                    <div className="flex gap-3 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="your@email.com"
                            className="flex-1 px-5 py-3 rounded-lg text-sm outline-none transition-all focus:ring-1 focus:ring-primary"
                            style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                        />
                        <button
                            className="px-6 py-3 rounded-lg text-bg font-semibold text-sm uppercase tracking-wider transition-all hover:scale-105"
                            style={{ background: 'var(--gradient-gold)' }}
                        >
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
