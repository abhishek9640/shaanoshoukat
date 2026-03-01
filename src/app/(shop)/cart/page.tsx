'use client';

import Link from 'next/link';
import { useCartStore } from '@/store/cart';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CartPage() {
    const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCartStore();

    if (items.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <ShoppingBag className="w-16 h-16 text-text-dim mx-auto mb-6" />
                <h1 className="text-3xl font-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                    Your Cart is <span className="text-gold-gradient">Empty</span>
                </h1>
                <p className="text-text-muted mb-8">Discover our home decor collections and add something special</p>
                <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 px-8 py-3 rounded-lg text-bg font-semibold text-sm uppercase tracking-wider"
                    style={{ background: 'var(--gradient-gold)' }}
                >
                    Continue Shopping <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        );
    }

    const shipping = totalPrice() > 999 ? 0 : 99;
    const tax = Math.round(totalPrice() * 0.18);
    const grandTotal = totalPrice() + shipping + tax;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
                Shopping <span className="text-gold-gradient">Cart</span>
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart items */}
                <div className="lg:col-span-2 space-y-4">
                    {items.map((item) => (
                        <div
                            key={item.product._id}
                            className="flex gap-4 sm:gap-6 p-4 sm:p-6 rounded-xl"
                            style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}
                        >
                            {/* Image placeholder */}
                            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-lg shrink-0 flex items-center justify-center" style={{ backgroundColor: 'var(--color-bg-elevated)' }}>
                                <ShoppingBag className="w-8 h-8 text-text-dim" />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between">
                                    <div>
                                        <h3 className="font-semibold text-text" style={{ fontFamily: 'var(--font-heading)' }}>{item.product.name}</h3>
                                        <p className="text-text-dim text-sm mt-1">SKU: {item.product.sku}</p>
                                    </div>
                                    <button
                                        onClick={() => removeItem(item.product._id)}
                                        className="text-text-dim hover:text-error transition-colors shrink-0 ml-2"
                                        aria-label="Remove item"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="flex items-center justify-between mt-4">
                                    {/* Quantity controls */}
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                                            className="w-8 h-8 rounded-lg flex items-center justify-center text-text-muted hover:text-primary transition-colors"
                                            style={{ border: '1px solid var(--color-border)' }}
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                                            className="w-8 h-8 rounded-lg flex items-center justify-center text-text-muted hover:text-primary transition-colors"
                                            style={{ border: '1px solid var(--color-border)' }}
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <p className="text-primary font-semibold text-lg">
                                        ₹{(item.product.price * item.quantity).toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order summary */}
                <div>
                    <div className="rounded-xl p-6 sticky top-28" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                        <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                            Order Summary
                        </h2>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-text-muted">Subtotal</span>
                                <span className="text-text">₹{totalPrice().toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-text-muted">Shipping</span>
                                <span className={shipping === 0 ? 'text-success' : 'text-text'}>
                                    {shipping === 0 ? 'Free' : `₹${shipping}`}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-text-muted">Tax (GST 18%)</span>
                                <span className="text-text">₹{tax.toLocaleString()}</span>
                            </div>
                            <hr style={{ borderColor: 'var(--color-border)' }} />
                            <div className="flex justify-between text-lg font-bold">
                                <span className="text-text">Total</span>
                                <span className="text-primary">₹{grandTotal.toLocaleString()}</span>
                            </div>
                        </div>

                        <Link
                            href="/checkout"
                            className="w-full mt-6 py-3 rounded-lg text-bg font-semibold text-sm uppercase tracking-wider transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
                            style={{ background: 'var(--gradient-gold)', display: 'flex' }}
                        >
                            Proceed to Checkout <ArrowRight className="w-4 h-4" />
                        </Link>

                        <button
                            onClick={clearCart}
                            className="w-full mt-3 py-2 text-text-dim hover:text-error text-sm transition-colors"
                        >
                            Clear Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
