'use client';

import { useEffect, useState } from 'react';
import { DollarSign, Package, ShoppingCart, Users, TrendingUp, AlertTriangle } from 'lucide-react';
import { DashboardStats } from '@/types';
import api from '@/lib/api';

const demoStats: DashboardStats = {
    totalUsers: 1542,
    totalProducts: 248,
    totalOrders: 3891,
    totalRevenue: 4523890,
    recentOrders: [],
    lowStockProducts: [],
};

export default function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats>(demoStats);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/users/dashboard/stats');
                setStats(data.data);
            } catch {
                // Use demo data
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const statCards = [
        { label: 'Total Revenue', value: `₹${(stats.totalRevenue / 100000).toFixed(1)}L`, icon: DollarSign, color: '#D4AF37', change: '+12.5%' },
        { label: 'Total Orders', value: stats.totalOrders.toLocaleString(), icon: ShoppingCart, color: '#4CAF50', change: '+8.2%' },
        { label: 'Total Products', value: stats.totalProducts.toLocaleString(), icon: Package, color: '#2196F3', change: '+3 new' },
        { label: 'Total Users', value: stats.totalUsers.toLocaleString(), icon: Users, color: '#FF9800', change: '+15.3%' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                    Dashboard <span className="text-gold-gradient">Overview</span>
                </h1>
                <p className="text-text-muted text-sm mt-1">Welcome back! Here&apos;s what&apos;s happening with your store.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                {statCards.map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-xl p-6 transition-all gold-glow"
                        style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}
                    >
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-text-muted text-sm">{stat.label}</p>
                                <p className="text-2xl font-bold text-text mt-1" style={{ fontFamily: 'var(--font-heading)' }}>{stat.value}</p>
                            </div>
                            <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
                                <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
                            </div>
                        </div>
                        <div className="flex items-center gap-1 mt-3">
                            <TrendingUp className="w-4 h-4 text-success" />
                            <span className="text-success text-sm font-medium">{stat.change}</span>
                            <span className="text-text-dim text-xs">vs last month</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Recent Orders */}
                <div className="rounded-xl p-6" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                    <h3 className="text-lg font-semibold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Recent Orders</h3>
                    <div className="space-y-3">
                        {stats.recentOrders.length > 0 ? stats.recentOrders.map((order) => (
                            <div key={order._id} className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: 'var(--color-bg-elevated)' }}>
                                <div>
                                    <p className="text-text text-sm font-medium">#{order._id.slice(-6)}</p>
                                    <p className="text-text-dim text-xs">{typeof order.user === 'object' ? order.user.name : 'Customer'}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-primary text-sm font-medium">₹{order.totalPrice.toLocaleString()}</p>
                                    <span className={`text-xs px-2 py-0.5 rounded-full ${order.status === 'delivered' ? 'bg-success/10 text-success' :
                                            order.status === 'shipped' ? 'bg-info/10 text-info' :
                                                order.status === 'cancelled' ? 'bg-error/10 text-error' :
                                                    'bg-warning/10 text-warning'
                                        }`}>
                                        {order.status}
                                    </span>
                                </div>
                            </div>
                        )) : (
                            <p className="text-text-dim text-sm text-center py-8">No recent orders</p>
                        )}
                    </div>
                </div>

                {/* Low Stock Alerts */}
                <div className="rounded-xl p-6" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
                        <AlertTriangle className="w-5 h-5 text-warning" />
                        Low Stock Alerts
                    </h3>
                    <div className="space-y-3">
                        {stats.lowStockProducts.length > 0 ? stats.lowStockProducts.map((product) => (
                            <div key={product._id} className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: 'var(--color-bg-elevated)' }}>
                                <div>
                                    <p className="text-text text-sm font-medium">{product.name}</p>
                                    <p className="text-text-dim text-xs">SKU: {product.sku}</p>
                                </div>
                                <span className={`text-xs px-3 py-1 rounded-full font-medium ${product.stock === 0 ? 'bg-error/10 text-error' : 'bg-warning/10 text-warning'
                                    }`}>
                                    {product.stock === 0 ? 'Out of Stock' : `${product.stock} left`}
                                </span>
                            </div>
                        )) : (
                            <p className="text-text-dim text-sm text-center py-8">All products are well-stocked</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
