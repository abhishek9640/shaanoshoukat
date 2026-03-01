'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Star, Heart, ShoppingBag, Minus, Plus, ChevronRight, Truck, Shield, RotateCcw, Loader2 } from 'lucide-react';
import api from '@/lib/api';
import { Product, Review } from '@/types';
import { useCartStore } from '@/store/cart';
import { useWishlistStore } from '@/store/wishlist';

export default function ProductDetailPage() {
    const params = useParams();
    const slug = params.slug as string;

    const [product, setProduct] = useState<Product | null>(null);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);

    const addToCart = useCartStore((s) => s.addItem);
    const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();

    useEffect(() => {
        if (!slug) return;
        const fetchProduct = async () => {
            try {
                setLoading(true);
                const { data } = await api.get(`/products/${slug}`);
                setProduct(data.data);
                // Fetch reviews
                if (data.data?._id) {
                    try {
                        const reviewRes = await api.get(`/reviews/${data.data._id}`);
                        setReviews(reviewRes.data.data || []);
                    } catch { /* reviews optional */ }
                }
            } catch (err) {
                console.error('Failed to fetch product', err);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [slug]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center pt-20 text-center px-4">
                <h1 className="text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                    Product Not <span className="text-gold-gradient">Found</span>
                </h1>
                <p className="text-text-muted mb-8">The product you&apos;re looking for doesn&apos;t exist or has been removed.</p>
                <Link href="/shop" className="px-8 py-3 rounded-lg text-bg font-semibold text-sm uppercase tracking-wider" style={{ background: 'var(--gradient-gold)' }}>
                    Back to Shop
                </Link>
            </div>
        );
    }

    const wishlisted = isInWishlist(product._id);
    const discount = product.comparePrice ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100) : 0;

    return (
        <div className="min-h-screen pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Breadcrumbs */}
                <nav className="flex items-center gap-2 text-sm text-text-muted mb-8">
                    <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                    <ChevronRight className="w-3 h-3" />
                    <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-text">{product.name}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Image Gallery */}
                    <div>
                        <div className="aspect-square rounded-xl overflow-hidden mb-4" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                            {product.images.length > 0 ? (
                                <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <ShoppingBag className="w-24 h-24 text-text-dim opacity-30" />
                                </div>
                            )}
                        </div>
                        {product.images.length > 1 && (
                            <div className="flex gap-3">
                                {product.images.map((img, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setSelectedImage(i)}
                                        className="w-20 h-20 rounded-lg overflow-hidden transition-all"
                                        style={{
                                            border: selectedImage === i ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                                            opacity: selectedImage === i ? 1 : 0.6,
                                        }}
                                    >
                                        <img src={img} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div>
                        {product.featured && (
                            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full mb-4" style={{ backgroundColor: 'rgba(212,175,55,0.15)', color: 'var(--color-primary)' }}>
                                Featured
                            </span>
                        )}

                        <h1 className="text-3xl sm:text-4xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                            {product.name}
                        </h1>

                        {/* Rating */}
                        <div className="flex items-center gap-3 mb-6">
                            <div className="flex gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`w-4 h-4 ${i < Math.round(product.ratings) ? 'text-primary fill-primary' : 'text-text-dim'}`} />
                                ))}
                            </div>
                            <span className="text-text-muted text-sm">({product.numReviews} reviews)</span>
                        </div>

                        {/* Price */}
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-3xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
                            {product.comparePrice && (
                                <>
                                    <span className="text-text-dim line-through text-lg">₹{product.comparePrice.toLocaleString()}</span>
                                    <span className="px-2 py-0.5 text-xs font-semibold rounded" style={{ backgroundColor: 'rgba(76,175,80,0.15)', color: 'var(--color-success)' }}>
                                        -{discount}%
                                    </span>
                                </>
                            )}
                        </div>

                        {/* Description */}
                        <p className="text-text-muted leading-relaxed mb-8">
                            {product.description}
                        </p>

                        {/* Stock */}
                        <div className="mb-6">
                            <span className={`text-sm font-medium ${product.stock > 0 ? 'text-success' : 'text-error'}`}>
                                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                            </span>
                        </div>

                        {/* Quantity + Add to Cart */}
                        {product.stock > 0 && (
                            <div className="flex flex-wrap gap-4 mb-8">
                                <div className="flex items-center rounded-lg" style={{ border: '1px solid var(--color-border)' }}>
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 text-text-muted hover:text-primary transition-colors">
                                        <Minus className="w-4 h-4" />
                                    </button>
                                    <span className="px-4 font-medium min-w-[40px] text-center">{quantity}</span>
                                    <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="p-3 text-text-muted hover:text-primary transition-colors">
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>
                                <button
                                    onClick={() => addToCart(product, quantity)}
                                    className="flex-1 flex items-center justify-center gap-2 px-8 py-3 rounded-lg text-bg font-semibold text-sm uppercase tracking-wider transition-all hover:scale-[1.02]"
                                    style={{ background: 'var(--gradient-gold)' }}
                                >
                                    <ShoppingBag className="w-4 h-4" />
                                    Add to Cart
                                </button>
                                <button
                                    onClick={() => wishlisted ? removeFromWishlist(product._id) : addToWishlist(product._id)}
                                    className="p-3 rounded-lg transition-all"
                                    style={{
                                        border: '1px solid var(--color-border)',
                                        color: wishlisted ? 'var(--color-primary)' : 'var(--color-text-muted)',
                                    }}
                                >
                                    <Heart className={`w-5 h-5 ${wishlisted ? 'fill-primary' : ''}`} />
                                </button>
                            </div>
                        )}

                        {/* Tags */}
                        {product.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-8">
                                {product.tags.map((tag) => (
                                    <span key={tag} className="px-3 py-1 text-xs rounded-full text-text-muted" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        {/* Features */}
                        <div className="grid grid-cols-3 gap-4 pt-8" style={{ borderTop: '1px solid var(--color-border)' }}>
                            {[
                                { icon: Truck, label: 'Free Shipping' },
                                { icon: Shield, label: 'Secure Pay' },
                                { icon: RotateCcw, label: '30-Day Returns' },
                            ].map(({ icon: Icon, label }) => (
                                <div key={label} className="text-center">
                                    <Icon className="w-5 h-5 text-primary mx-auto mb-1" />
                                    <p className="text-text-dim text-xs">{label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Reviews Section */}
                <div className="mt-20">
                    <h2 className="text-2xl font-bold mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
                        Customer <span className="text-gold-gradient">Reviews</span>
                    </h2>
                    {reviews.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {reviews.map((review) => (
                                <div key={review._id} className="rounded-xl p-6" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: 'rgba(212,175,55,0.15)', color: 'var(--color-primary)' }}>
                                            {review.user.name[0]}
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">{review.user.name}</p>
                                            <div className="flex gap-0.5">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'text-primary fill-primary' : 'text-text-dim'}`} />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    {review.title && <p className="font-semibold text-sm mb-1">{review.title}</p>}
                                    <p className="text-text-muted text-sm leading-relaxed">{review.comment}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-text-muted">No reviews yet. Be the first to review this product!</p>
                    )}
                </div>
            </div>
        </div>
    );
}
