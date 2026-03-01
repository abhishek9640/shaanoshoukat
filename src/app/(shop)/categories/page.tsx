'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Loader2, Layers } from 'lucide-react';
import api from '@/lib/api';
import { Category } from '@/types';

const roomEmojis: Record<string, string> = {
    'living-room': '🛋️',
    'bedroom': '🛏️',
    'kitchen-dining': '🍽️',
    'lighting': '💡',
    'bathroom': '🛁',
    'outdoor': '🌿',
};

const fallbackCategories = [
    { _id: '1', name: 'Living Room', slug: 'living-room', description: 'Sofas, rugs, coffee tables, and statement decor for your living spaces.', isActive: true, order: 0 },
    { _id: '2', name: 'Bedroom', slug: 'bedroom', description: 'Bedding, cushions, nightstands, and ambient lighting for restful spaces.', isActive: true, order: 1 },
    { _id: '3', name: 'Kitchen & Dining', slug: 'kitchen-dining', description: 'Tableware, dining tables, bar stools, and kitchen accents.', isActive: true, order: 2 },
    { _id: '4', name: 'Lighting', slug: 'lighting', description: 'Table lamps, pendant lights, floor lamps, and candle holders.', isActive: true, order: 3 },
    { _id: '5', name: 'Bathroom', slug: 'bathroom', description: 'Mirrors, vanity accessories, towel sets, and spa essentials.', isActive: true, order: 4 },
    { _id: '6', name: 'Outdoor', slug: 'outdoor', description: 'Planters, garden decor, patio furniture, and outdoor lighting.', isActive: true, order: 5 },
];

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const { data } = await api.get('/categories');
                const cats = data.data || [];
                setCategories(cats.length > 0 ? cats : fallbackCategories as Category[]);
            } catch {
                setCategories(fallbackCategories as Category[]);
            } finally {
                setLoading(false);
            }
        };
        fetchCategories();
    }, []);

    return (
        <div className="min-h-screen pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-primary text-sm uppercase tracking-[0.3em] font-medium">Browse by</span>
                    <h1 className="text-4xl sm:text-5xl font-bold mt-2" style={{ fontFamily: 'var(--font-heading)' }}>
                        Room <span className="text-gold-gradient">Collections</span>
                    </h1>
                    <p className="text-text-muted mt-4 max-w-lg mx-auto">
                        Find the perfect pieces for every room in your home. Curated collections designed to inspire.
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="w-8 h-8 text-primary animate-spin" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {categories.filter(c => c.isActive).map((cat) => (
                            <Link
                                key={cat._id}
                                href={`/shop?category=${cat.slug}`}
                                className="group rounded-xl overflow-hidden transition-all duration-500 gold-glow"
                                style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}
                            >
                                {/* Image / Emoji area */}
                                <div className="h-48 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--color-bg-elevated), var(--color-bg-surface))' }}>
                                    {cat.image ? (
                                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-7xl">
                                            {roomEmojis[cat.slug] || '🏠'}
                                        </span>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <h2 className="text-xl font-semibold group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>
                                            {cat.name}
                                        </h2>
                                        <ChevronRight className="w-5 h-5 text-text-dim group-hover:text-primary transition-all group-hover:translate-x-1" />
                                    </div>
                                    {cat.description && (
                                        <p className="text-text-muted text-sm leading-relaxed">{cat.description}</p>
                                    )}
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
