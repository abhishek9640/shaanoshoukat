import { Sparkles, Heart, Shield, Truck } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
    return (
        <div className="min-h-screen pt-24 pb-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-primary text-sm uppercase tracking-[0.3em] font-medium">Our Story</span>
                    <h1 className="text-4xl sm:text-5xl font-bold mt-2" style={{ fontFamily: 'var(--font-heading)' }}>
                        About <span className="text-gold-gradient">Shaano Shoukat</span>
                    </h1>
                </div>

                {/* Story */}
                <div className="rounded-xl p-8 sm:p-12 mb-12" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                    <p className="text-text-muted text-lg leading-relaxed mb-6">
                        Founded in 2024, Shaano Shoukat began with a simple belief — that your home should be a reflection of who you are. We set out to bridge the gap between master artisans and modern homeowners, bringing handcrafted, thoughtfully designed decor to living spaces across India.
                    </p>
                    <p className="text-text-muted text-lg leading-relaxed mb-6">
                        Every piece in our collection is curated with intention. From hand-woven rugs crafted in Rajasthan to brass lighting inspired by vintage Parisian design, we celebrate the art of living beautifully. Our team travels across the country — and the world — to discover artisans whose craft tells a story.
                    </p>
                    <p className="text-text-muted text-lg leading-relaxed">
                        We don&apos;t just sell decor; we help you create spaces that feel like home — warm, personal, and alive with character. Whether you&apos;re furnishing your first apartment or redesigning a heritage home, we&apos;re here to help you find pieces that resonate.
                    </p>
                </div>

                {/* Values */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                    {[
                        { icon: Sparkles, title: 'Artisan Craft', desc: 'Each piece is handcrafted by skilled artisans using traditional techniques passed down through generations.' },
                        { icon: Heart, title: 'Curated with Love', desc: 'Our team personally selects every item, ensuring it meets our standards of quality, design, and sustainability.' },
                        { icon: Shield, title: 'Quality Assured', desc: 'We stand behind every product with rigorous quality checks and a 30-day satisfaction guarantee.' },
                        { icon: Truck, title: 'Delivered with Care', desc: 'Every order is thoughtfully packed and shipped with insurance to ensure it arrives in perfect condition.' },
                    ].map(({ icon: Icon, title, desc }) => (
                        <div key={title} className="rounded-xl p-6 transition-all duration-500 gold-glow" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                            <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: 'rgba(212,175,55,0.1)' }}>
                                <Icon className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>{title}</h3>
                            <p className="text-text-muted text-sm leading-relaxed">{desc}</p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                        Ready to <span className="text-gold-gradient">Transform</span> Your Space?
                    </h2>
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-lg text-bg font-semibold text-sm uppercase tracking-wider transition-all hover:scale-105"
                        style={{ background: 'var(--gradient-gold)' }}
                    >
                        Explore Our Collection
                    </Link>
                </div>
            </div>
        </div>
    );
}
