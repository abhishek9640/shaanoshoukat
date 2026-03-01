'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, Grid3X3, LayoutList, Search, Loader2 } from 'lucide-react';
import ProductCard from '@/components/shop/ProductCard';
import { Product } from '@/types';
import api from '@/lib/api';

export default function ShopPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-20"><Loader2 className="w-8 h-8 text-primary animate-spin" /></div>}>
            <ShopContent />
        </Suspense>
    );
}

function ShopContent() {
    const searchParams = useSearchParams();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [sort, setSort] = useState('createdAt');
    const [searchQuery, setSearchQuery] = useState('');
    const [gridView, setGridView] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, [page, sort, searchParams]);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const params: any = { page, limit: 12, sort };
            const category = searchParams.get('category');
            if (category) params.category = category;
            if (searchQuery) params.search = searchQuery;

            const { data } = await api.get('/products', { params });
            setProducts(data.data || []);
            setTotalPages(data.pagination?.pages || 1);
        } catch {
            // Use demo data if backend is not running
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                    Our <span className="text-gold-gradient">Collection</span>
                </h1>
                <p className="text-text-muted mt-2">Discover home decor curated for your spaces</p>
            </div>

            {/* Filters bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 p-4 rounded-xl" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                {/* Search */}
                <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && fetchProducts()}
                        className="w-full pl-10 pr-4 py-2 rounded-lg text-sm outline-none transition-all focus:ring-1 focus:ring-primary"
                        style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                    />
                </div>

                {/* Sort */}
                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="px-4 py-2 rounded-lg text-sm outline-none cursor-pointer"
                    style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                >
                    <option value="createdAt">Newest First</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                    <option value="name">Name A-Z</option>
                </select>

                {/* View toggle */}
                <div className="flex gap-1">
                    <button
                        onClick={() => setGridView(true)}
                        className={`p-2 rounded-lg transition-colors ${gridView ? 'text-primary bg-primary/10' : 'text-text-muted hover:text-primary'}`}
                    >
                        <Grid3X3 className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => setGridView(false)}
                        className={`p-2 rounded-lg transition-colors ${!gridView ? 'text-primary bg-primary/10' : 'text-text-muted hover:text-primary'}`}
                    >
                        <LayoutList className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Products grid */}
            {loading ? (
                <div className={`grid gap-6 ${gridView ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className="rounded-xl overflow-hidden" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                            <div className="aspect-[3/4] animate-shimmer" />
                            <div className="p-4 space-y-2">
                                <div className="h-4 w-3/4 rounded animate-shimmer" />
                                <div className="h-4 w-1/2 rounded animate-shimmer" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : products.length > 0 ? (
                <div className={`grid gap-6 ${gridView ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'grid-cols-1'}`}>
                    {products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                    <SlidersHorizontal className="w-12 h-12 text-text-dim mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-text mb-2" style={{ fontFamily: 'var(--font-heading)' }}>No Products Found</h3>
                    <p className="text-text-muted">Try adjusting your filters or search query</p>
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12">
                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setPage(i + 1)}
                            className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${page === i + 1
                                ? 'text-bg'
                                : 'text-text-muted hover:text-primary'
                                }`}
                            style={page === i + 1 ? { background: 'var(--gradient-gold)' } : { border: '1px solid var(--color-border)' }}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
