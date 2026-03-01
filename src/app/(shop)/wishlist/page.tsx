'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Trash2, Loader2 } from 'lucide-react';
import { useWishlistStore } from '@/store/wishlist';
import { useCartStore } from '@/store/cart';
import api from '@/lib/api';
import { Product } from '@/types';

export default function WishlistPage() {
    const { items: wishlistIds, removeItem } = useWishlistStore();
    const addToCart = useCartStore((s) => s.addItem);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            if (wishlistIds.length === 0) {
                setProducts([]);
                setLoading(false);
                return;
            }
            try {
                // Fetch all products and filter by wishlist IDs
                const { data } = await api.get('/products', { params: { limit: 100 } });
                const allProducts: Product[] = data.data || [];
                setProducts(allProducts.filter(p => wishlistIds.includes(p._id)));
            } catch {
                setProducts([]);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [wishlistIds]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                        My <span className="text-gold-gradient">Wishlist</span>
                    </h1>
                    <p className="text-text-muted mt-2">{wishlistIds.length} {wishlistIds.length === 1 ? 'item' : 'items'} saved</p>
                </div>

                {products.length === 0 ? (
                    <div className="text-center py-20">
                        <Heart className="w-16 h-16 text-text-dim mx-auto mb-6" />
                        <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                            Your Wishlist is <span className="text-gold-gradient">Empty</span>
                        </h2>
                        <p className="text-text-muted mb-8">Save your favorite home decor pieces for later</p>
                        <Link href="/shop" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg text-bg font-semibold text-sm uppercase tracking-wider" style={{ background: 'var(--gradient-gold)' }}>
                            <ShoppingBag className="w-4 h-4" />
                            Explore Collection
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <div key={product._id} className="rounded-xl overflow-hidden group transition-all duration-500 gold-glow" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                                <Link href={`/product/${product.slug}`} className="block">
                                    <div className="aspect-square relative" style={{ backgroundColor: 'var(--color-bg-elevated)' }}>
                                        {product.images.length > 0 ? (
                                            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <ShoppingBag className="w-12 h-12 text-text-dim opacity-30" />
                                            </div>
                                        )}
                                    </div>
                                </Link>
                                <div className="p-4">
                                    <Link href={`/product/${product.slug}`}>
                                        <h3 className="font-medium hover:text-primary transition-colors line-clamp-1" style={{ fontFamily: 'var(--font-heading)' }}>
                                            {product.name}
                                        </h3>
                                    </Link>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="text-primary font-semibold text-lg">₹{product.price.toLocaleString()}</span>
                                        {product.comparePrice && (
                                            <span className="text-text-dim line-through text-sm">₹{product.comparePrice.toLocaleString()}</span>
                                        )}
                                    </div>
                                    <div className="flex gap-2 mt-4">
                                        <button
                                            onClick={() => addToCart(product)}
                                            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-bg text-sm font-semibold transition-all hover:scale-[1.02]"
                                            style={{ background: 'var(--gradient-gold)' }}
                                        >
                                            <ShoppingBag className="w-4 h-4" />
                                            Add to Cart
                                        </button>
                                        <button
                                            onClick={() => removeItem(product._id)}
                                            className="p-2 rounded-lg text-text-muted hover:text-error transition-colors"
                                            style={{ border: '1px solid var(--color-border)' }}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
