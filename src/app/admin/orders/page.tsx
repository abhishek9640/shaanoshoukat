'use client';

import { useEffect, useState } from 'react';
import { Search, Eye, Truck, CheckCircle, XCircle } from 'lucide-react';
import { Order } from '@/types';
import api from '@/lib/api';

const statusColors: Record<string, string> = {
    pending: 'bg-warning/10 text-warning',
    confirmed: 'bg-info/10 text-info',
    processing: 'bg-info/10 text-info',
    shipped: 'bg-primary/10 text-primary',
    delivered: 'bg-success/10 text-success',
    cancelled: 'bg-error/10 text-error',
    refunded: 'bg-text-dim/10 text-text-dim',
};

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState('all');

    useEffect(() => {
        fetchOrders();
    }, [statusFilter]);

    const fetchOrders = async () => {
        try {
            const params: any = {};
            if (statusFilter !== 'all') params.status = statusFilter;
            const { data } = await api.get('/orders', { params });
            setOrders(data.data || []);
        } catch {
            setOrders([]);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (orderId: string, status: string) => {
        try {
            await api.put(`/orders/${orderId}/status`, { status });
            fetchOrders();
        } catch (err) {
            alert('Failed to update order status');
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                Order <span className="text-gold-gradient">Management</span>
            </h1>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
                {['all', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
                    <button
                        key={status}
                        onClick={() => setStatusFilter(status)}
                        className={`px-4 py-2 rounded-lg text-xs uppercase tracking-wider font-medium transition-all ${statusFilter === status ? 'text-bg' : 'text-text-muted hover:text-primary'
                            }`}
                        style={statusFilter === status ? { background: 'var(--gradient-gold)' } : { border: '1px solid var(--color-border)' }}
                    >
                        {status}
                    </button>
                ))}
            </div>

            {/* Orders table */}
            <div className="rounded-xl overflow-hidden" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                <table className="w-full">
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                            <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-text-muted font-medium">Order ID</th>
                            <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-text-muted font-medium">Customer</th>
                            <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-text-muted font-medium">Total</th>
                            <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-text-muted font-medium">Status</th>
                            <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-text-muted font-medium">Payment</th>
                            <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-text-muted font-medium">Date</th>
                            <th className="text-right px-6 py-4 text-xs uppercase tracking-wider text-text-muted font-medium">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            [...Array(5)].map((_, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                    {[...Array(7)].map((_, j) => (
                                        <td key={j} className="px-6 py-4"><div className="h-4 rounded animate-shimmer" /></td>
                                    ))}
                                </tr>
                            ))
                        ) : orders.length > 0 ? (
                            orders.map((order) => (
                                <tr key={order._id} className="hover:bg-bg-elevated transition-colors" style={{ borderBottom: '1px solid var(--color-border)' }}>
                                    <td className="px-6 py-4 text-sm text-text font-medium">#{order._id.slice(-8)}</td>
                                    <td className="px-6 py-4 text-sm text-text-muted">
                                        {typeof order.user === 'object' ? order.user.name : 'Customer'}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-primary font-medium">₹{order.totalPrice.toLocaleString()}</td>
                                    <td className="px-6 py-4">
                                        <span className={`text-xs px-2 py-1 rounded-full capitalize ${statusColors[order.status] || ''}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        {order.isPaid ? (
                                            <span className="flex items-center gap-1 text-xs text-success"><CheckCircle className="w-3 h-3" /> Paid</span>
                                        ) : (
                                            <span className="flex items-center gap-1 text-xs text-warning"><XCircle className="w-3 h-3" /> Unpaid</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-text-muted">
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-2 rounded-lg text-text-muted hover:text-info hover:bg-info/10 transition-colors" aria-label="View">
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            {order.status === 'confirmed' && (
                                                <button
                                                    onClick={() => handleStatusUpdate(order._id, 'shipped')}
                                                    className="p-2 rounded-lg text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
                                                    aria-label="Ship"
                                                >
                                                    <Truck className="w-4 h-4" />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={7} className="px-6 py-16 text-center text-text-muted">No orders found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
