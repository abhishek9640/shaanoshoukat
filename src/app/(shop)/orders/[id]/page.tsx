'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { ArrowLeft, Package, Truck, CheckCircle, Clock, XCircle, Loader2 } from 'lucide-react';
import api from '@/lib/api';
import { Order } from '@/types';

const statusSteps = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];
const statusIcons: Record<string, any> = {
    pending: Clock,
    confirmed: CheckCircle,
    processing: Package,
    shipped: Truck,
    delivered: CheckCircle,
    cancelled: XCircle,
};

export default function OrderDetailPage() {
    const params = useParams();
    const id = params.id as string;
    const { status: authStatus } = useSession();
    const router = useRouter();
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (authStatus === 'unauthenticated') {
            router.push('/login');
            return;
        }
        if (authStatus !== 'authenticated' || !id) return;

        const fetchOrder = async () => {
            try {
                const { data } = await api.get(`/orders/${id}`);
                setOrder(data.data);
            } catch (err) {
                console.error('Failed to fetch order', err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrder();
    }, [authStatus, id, router]);

    if (authStatus === 'loading' || loading) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
        );
    }

    if (!order) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center pt-20 text-center px-4">
                <h1 className="text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                    Order Not <span className="text-gold-gradient">Found</span>
                </h1>
                <Link href="/orders" className="text-primary hover:text-primary-light text-sm uppercase tracking-wider">
                    ← Back to Orders
                </Link>
            </div>
        );
    }

    const currentStep = statusSteps.indexOf(order.status);
    const isCancelled = order.status === 'cancelled' || order.status === 'refunded';

    return (
        <div className="min-h-screen pt-24 pb-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back */}
                <Link href="/orders" className="inline-flex items-center gap-2 text-text-muted hover:text-primary transition-colors text-sm mb-8">
                    <ArrowLeft className="w-4 h-4" /> Back to Orders
                </Link>

                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                            Order <span className="text-gold-gradient">#{order._id.slice(-8).toUpperCase()}</span>
                        </h1>
                        <p className="text-text-muted text-sm mt-1">
                            Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                    </div>
                    <span className={`px-3 py-1 text-sm font-semibold rounded-full capitalize ${isCancelled ? 'bg-error/15 text-error' : 'bg-primary/15 text-primary'}`}>
                        {order.status}
                    </span>
                </div>

                {/* Status Timeline */}
                {!isCancelled && (
                    <div className="rounded-xl p-6 mb-8" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                        <div className="flex items-center justify-between">
                            {statusSteps.map((step, i) => {
                                const Icon = statusIcons[step] || Clock;
                                const isActive = i <= currentStep;
                                return (
                                    <div key={step} className="flex flex-col items-center flex-1 relative">
                                        {i > 0 && (
                                            <div
                                                className="absolute top-4 right-1/2 w-full h-0.5"
                                                style={{ backgroundColor: i <= currentStep ? 'var(--color-primary)' : 'var(--color-border)', transform: 'translateX(-50%)' }}
                                            />
                                        )}
                                        <div
                                            className="w-8 h-8 rounded-full flex items-center justify-center relative z-10"
                                            style={{
                                                backgroundColor: isActive ? 'var(--color-primary)' : 'var(--color-bg-elevated)',
                                                border: isActive ? 'none' : '1px solid var(--color-border)',
                                            }}
                                        >
                                            <Icon className={`w-4 h-4 ${isActive ? 'text-bg' : 'text-text-dim'}`} />
                                        </div>
                                        <span className={`text-xs mt-2 capitalize ${isActive ? 'text-primary' : 'text-text-dim'}`}>{step}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Items */}
                <div className="rounded-xl overflow-hidden mb-8" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                    <div className="p-6">
                        <h2 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Order Items</h2>
                        <div className="space-y-4">
                            {order.items.map((item, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0" style={{ backgroundColor: 'var(--color-bg-elevated)' }}>
                                        {item.image ? (
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <Package className="w-6 h-6 text-text-dim" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium text-sm">{item.name}</p>
                                        <p className="text-text-muted text-xs">Qty: {item.quantity}</p>
                                    </div>
                                    <span className="text-primary font-semibold">₹{(item.price * item.quantity).toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Price Breakdown */}
                    <div className="p-6" style={{ borderTop: '1px solid var(--color-border)' }}>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between"><span className="text-text-muted">Subtotal</span><span>₹{order.itemsPrice.toLocaleString()}</span></div>
                            <div className="flex justify-between"><span className="text-text-muted">Shipping</span><span>{order.shippingPrice === 0 ? 'Free' : `₹${order.shippingPrice.toLocaleString()}`}</span></div>
                            <div className="flex justify-between"><span className="text-text-muted">Tax</span><span>₹{order.taxPrice.toLocaleString()}</span></div>
                            {order.discountAmount > 0 && (
                                <div className="flex justify-between text-success"><span>Discount</span><span>-₹{order.discountAmount.toLocaleString()}</span></div>
                            )}
                            <div className="flex justify-between font-bold text-lg pt-2" style={{ borderTop: '1px solid var(--color-border)' }}>
                                <span>Total</span>
                                <span className="text-primary">₹{order.totalPrice.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Shipping Address */}
                <div className="rounded-xl p-6" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                    <h2 className="text-lg font-semibold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>Shipping Address</h2>
                    <p className="text-text-muted text-sm leading-relaxed">
                        {order.shippingAddress.street}<br />
                        {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br />
                        {order.shippingAddress.country}
                    </p>
                </div>
            </div>
        </div>
    );
}
