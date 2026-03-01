'use client';

import Link from 'next/link';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '@/types';
import { useCartStore } from '@/store/cart';
import { useWishlistStore } from '@/store/wishlist';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const addItem = useCartStore((s) => s.addItem);
    const { addItem: addWishlist, removeItem: removeWishlist, isInWishlist } = useWishlistStore();
    const wishlisted = isInWishlist(product._id);

    const discount = product.comparePrice
        ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
        : 0;

    return (
        <div className="group relative rounded-xl overflow-hidden transition-all duration-500 gold-glow" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
            {/* Image */}
            <Link href={`/product/${product.slug}`} className="block relative overflow-hidden aspect-[3/4]">
                <div
                    className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                    style={{
                        backgroundColor: 'var(--color-bg-elevated)',
                        backgroundImage: product.images[0] ? `url(${product.images[0]})` : undefined,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                >
                    {!product.images[0] && (
                        <div className="w-full h-full flex items-center justify-center text-text-dim">
                            <ShoppingBag className="w-12 h-12" />
                        </div>
                    )}
                </div>

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.featured && (
                        <span className="text-xs px-3 py-1 rounded-full font-medium text-bg" style={{ background: 'var(--gradient-gold)' }}>
                            Featured
                        </span>
                    )}
                    {discount > 0 && (
                        <span className="text-xs px-3 py-1 rounded-full font-medium bg-error text-white">
                            -{discount}%
                        </span>
                    )}
                </div>

                {/* Quick actions overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            addItem(product);
                        }}
                        className="w-12 h-12 rounded-full flex items-center justify-center text-bg transition-all hover:scale-110"
                        style={{ background: 'var(--gradient-gold)' }}
                        aria-label="Add to cart"
                    >
                        <ShoppingBag className="w-5 h-5" />
                    </button>
                </div>
            </Link>

            {/* Wishlist button */}
            <button
                onClick={() => wishlisted ? removeWishlist(product._id) : addWishlist(product._id)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all"
                style={{ backgroundColor: 'rgba(11,11,11,0.7)', backdropFilter: 'blur(4px)' }}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
                <Heart className={`w-4 h-4 transition-colors ${wishlisted ? 'text-error fill-error' : 'text-white'}`} />
            </button>

            {/* Info */}
            <div className="p-4">
                <p className="text-text-dim text-xs uppercase tracking-wider mb-1">
                    {typeof product.category === 'object' ? product.category.name : 'Collection'}
                </p>
                <Link href={`/product/${product.slug}`}>
                    <h3 className="font-medium text-text hover:text-primary transition-colors line-clamp-1" style={{ fontFamily: 'var(--font-heading)' }}>
                        {product.name}
                    </h3>
                </Link>

                {/* Rating */}
                {product.numReviews > 0 && (
                    <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={`w-3 h-3 ${i < Math.round(product.ratings) ? 'text-primary fill-primary' : 'text-text-dim'}`}
                            />
                        ))}
                        <span className="text-text-dim text-xs ml-1">({product.numReviews})</span>
                    </div>
                )}

                {/* Price */}
                <div className="flex items-center gap-2 mt-2">
                    <span className="text-primary font-semibold text-lg">₹{product.price.toLocaleString()}</span>
                    {product.comparePrice && (
                        <span className="text-text-dim line-through text-sm">₹{product.comparePrice.toLocaleString()}</span>
                    )}
                </div>

                {product.stock <= 5 && product.stock > 0 && (
                    <p className="text-warning text-xs mt-2">Only {product.stock} left</p>
                )}
                {product.stock === 0 && (
                    <p className="text-error text-xs mt-2">Out of Stock</p>
                )}
            </div>
        </div>
    );
}
