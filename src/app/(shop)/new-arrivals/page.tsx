'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Sparkles, Loader2 } from 'lucide-react';
import api from '@/lib/api';
import { Product } from '@/types';
import ProductCard from '@/components/shop/ProductCard';

export default function NewArrivalsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await api.get('/products', { params: { sort: '-createdAt', limit: 12 } });
                setProducts(data.data || []);
            } catch (err) {
                console.error('Failed to fetch new arrivals', err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div className="min-h-screen pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <Sparkles className="w-5 h-5 text-primary" />
                        <span className="text-primary text-sm uppercase tracking-[0.3em] font-medium">Just Arrived</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                        New <span className="text-gold-gradient">Arrivals</span>
                    </h1>
                    <p className="text-text-muted mt-4 max-w-lg mx-auto">
                        The latest additions to our home decor collection — fresh designs, handpicked for your spaces.
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="w-8 h-8 text-primary animate-spin" />
                    </div>
                ) : products.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <Sparkles className="w-16 h-16 text-text-dim mx-auto mb-6" />
                        <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                            Coming <span className="text-gold-gradient">Soon</span>
                        </h2>
                        <p className="text-text-muted mb-8">New pieces are being curated. Check back shortly!</p>
                        <Link href="/shop" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg text-bg font-semibold text-sm uppercase tracking-wider" style={{ background: 'var(--gradient-gold)' }}>
                            Browse All Products
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
