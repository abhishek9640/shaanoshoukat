'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import {
    LayoutDashboard, Package, FolderTree, ShoppingCart, Users,
    Tags, FileEdit, Crown, ChevronLeft, BarChart3, Settings
} from 'lucide-react';

const sidebarItems = [
    { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { label: 'Products', href: '/admin/products', icon: Package },
    { label: 'Categories', href: '/admin/categories', icon: FolderTree },
    { label: 'Orders', href: '/admin/orders', icon: ShoppingCart },
    { label: 'Users', href: '/admin/users', icon: Users },
    { label: 'Coupons', href: '/admin/coupons', icon: Tags },
    { label: 'CMS Content', href: '/admin/cms', icon: FileEdit },
    { label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { data: session } = useSession();

    return (
        <div className="flex min-h-screen" style={{ backgroundColor: 'var(--color-bg)' }}>
            {/* Sidebar */}
            <aside className="w-64 shrink-0 hidden lg:block" style={{ backgroundColor: 'var(--color-bg-surface)', borderRight: '1px solid var(--color-border)' }}>
                <div className="flex flex-col h-full">
                    {/* Brand */}
                    <div className="p-6" style={{ borderBottom: '1px solid var(--color-border)' }}>
                        <Link href="/admin" className="flex items-center gap-2">
                            <Crown className="w-7 h-7 text-primary" />
                            <div>
                                <p className="font-bold text-text text-sm tracking-wider" style={{ fontFamily: 'var(--font-heading)' }}>ADMIN</p>
                                <p className="text-text-dim text-xs">Shaano Shoukat</p>
                            </div>
                        </Link>
                    </div>

                    {/* Nav */}
                    <nav className="flex-1 p-4 space-y-1">
                        {sidebarItems.map((item) => {
                            const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all ${isActive
                                            ? 'text-bg font-medium'
                                            : 'text-text-muted hover:text-primary hover:bg-bg-elevated'
                                        }`}
                                    style={isActive ? { background: 'var(--gradient-gold)' } : undefined}
                                >
                                    <item.icon className="w-5 h-5" />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Footer */}
                    <div className="p-4" style={{ borderTop: '1px solid var(--color-border)' }}>
                        <Link href="/" className="flex items-center gap-2 text-text-muted hover:text-primary transition-colors text-sm">
                            <ChevronLeft className="w-4 h-4" />
                            Back to Store
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                {/* Top bar */}
                <div className="sticky top-0 z-40 px-6 py-4 flex items-center justify-between" style={{ backgroundColor: 'rgba(11,11,11,0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--color-border)' }}>
                    <h2 className="text-lg font-semibold text-text" style={{ fontFamily: 'var(--font-heading)' }}>
                        {sidebarItems.find((i) => pathname === i.href || (i.href !== '/admin' && pathname.startsWith(i.href)))?.label || 'Admin'}
                    </h2>
                    <div className="flex items-center gap-3">
                        <span className="text-text-muted text-sm">{session?.user?.name || 'Admin'}</span>
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-bg" style={{ background: 'var(--gradient-gold)' }}>
                            {(session?.user?.name || 'A')[0].toUpperCase()}
                        </div>
                    </div>
                </div>

                <div className="p-6">
                    {children}
                </div>
            </main>
        </div>
    );
}
