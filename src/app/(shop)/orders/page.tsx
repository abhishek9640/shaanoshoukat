'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Package, ChevronRight, Loader2, ShoppingBag } from 'lucide-react';
import api from '@/lib/api';
import { Order } from '@/types';

const statusColors: Record<string, string> = {
    pending: 'rgba(255,152,0,0.15)',
    confirmed: 'rgba(33,150,243,0.15)',
    processing: 'rgba(33,150,243,0.15)',
    shipped: 'rgba(156,39,176,0.15)',
    delivered: 'rgba(76,175,80,0.15)',
    cancelled: 'rgba(244,67,54,0.15)',
    refunded: 'rgba(158,158,158,0.15)',
};

const statusTextColors: Record<string, string> = {
    pending: '#FF9800',
    confirmed: '#2196F3',
    processing: '#2196F3',
    shipped: '#9C27B0',
    delivered: '#4CAF50',
    cancelled: '#F44336',
    refunded: '#9E9E9E',
};

export default function OrdersPage() {
    const { data: session, status: authStatus } = useSession();
    const router = useRouter();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (authStatus === 'unauthenticated') {
            router.push('/login');
            return;
        }
        if (authStatus !== 'authenticated') return;

        const fetchOrders = async () => {
            try {
                const { data } = await api.get('/orders/my-orders');
                setOrders(data.data || []);
            } catch (err) {
                console.error('Failed to fetch orders', err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, [authStatus, router]);

    if (authStatus === 'loading' || loading) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                        My <span className="text-gold-gradient">Orders</span>
                    </h1>
                    <p className="text-text-muted mt-2">{orders.length} {orders.length === 1 ? 'order' : 'orders'} placed</p>
                </div>

                {orders.length === 0 ? (
                    <div className="text-center py-20">
                        <Package className="w-16 h-16 text-text-dim mx-auto mb-6" />
                        <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                            No Orders <span className="text-gold-gradient">Yet</span>
                        </h2>
                        <p className="text-text-muted mb-8">Start shopping to see your orders here</p>
                        <Link href="/shop" className="inline-flex items-center gap-2 px-8 py-3 rounded-lg text-bg font-semibold text-sm uppercase tracking-wider" style={{ background: 'var(--gradient-gold)' }}>
                            <ShoppingBag className="w-4 h-4" /> Shop Now
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {orders.map((order) => (
                            <Link
                                key={order._id}
                                href={`/orders/${order._id}`}
                                className="block rounded-xl p-6 transition-all duration-300 gold-glow group"
                                style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-text-muted text-sm">#{order._id.slice(-8).toUpperCase()}</span>
                                            <span
                                                className="px-2 py-0.5 text-xs font-semibold rounded-full capitalize"
                                                style={{
                                                    backgroundColor: statusColors[order.status] || 'rgba(158,158,158,0.15)',
                                                    color: statusTextColors[order.status] || '#9E9E9E',
                                                }}
                                            >
                                                {order.status}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-4 text-sm">
                                            <span className="text-text">{order.items.length} {order.items.length === 1 ? 'item' : 'items'}</span>
                                            <span className="text-primary font-semibold">₹{order.totalPrice.toLocaleString()}</span>
                                            <span className="text-text-dim">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-text-dim group-hover:text-primary transition-all group-hover:translate-x-1" />
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
