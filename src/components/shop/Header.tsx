'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { useState } from 'react';
import { ShoppingBag, Heart, User, Menu, X, Search, Home } from 'lucide-react';
import { useCartStore } from '@/store/cart';

export default function Header() {
    const { data: session } = useSession();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const totalItems = useCartStore((s) => s.totalItems);

    const isAdmin = (session?.user as any)?.role === 'admin' || (session?.user as any)?.role === 'editor';

    return (
        <header className="fixed top-0 left-0 right-0 z-50" style={{ backgroundColor: 'rgba(11,11,11,0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--color-border)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <Home className="w-8 h-8 text-primary transition-transform group-hover:scale-110" />
                        <span className="text-2xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-heading)' }}>
                            <span className="text-gold-gradient">SHAANO</span>
                            <span className="text-text-muted ml-1">SHOUKAT</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {[
                            { label: 'Shop', href: '/shop' },
                            { label: 'Rooms', href: '/categories' },
                            { label: 'New Arrivals', href: '/new-arrivals' },
                            { label: 'About', href: '/about' },
                        ].map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="text-text-muted hover:text-primary transition-colors text-sm uppercase tracking-widest font-medium"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSearchOpen(!searchOpen)}
                            className="text-text-muted hover:text-primary transition-colors"
                            aria-label="Search"
                        >
                            <Search className="w-5 h-5" />
                        </button>

                        <Link href="/wishlist" className="text-text-muted hover:text-primary transition-colors relative">
                            <Heart className="w-5 h-5" />
                        </Link>

                        <Link href="/cart" className="text-text-muted hover:text-primary transition-colors relative">
                            <ShoppingBag className="w-5 h-5" />
                            {totalItems() > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary text-bg text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                                    {totalItems()}
                                </span>
                            )}
                        </Link>

                        {session ? (
                            <div className="relative group">
                                <button className="text-text-muted hover:text-primary transition-colors flex items-center gap-2">
                                    <User className="w-5 h-5" />
                                    <span className="hidden sm:inline text-sm">{session.user?.name?.split(' ')[0]}</span>
                                </button>
                                <div className="absolute right-0 top-full mt-2 w-48 py-2 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                                    <Link href="/profile" className="block px-4 py-2 text-sm text-text-muted hover:text-primary hover:bg-bg-elevated transition-colors">
                                        Profile
                                    </Link>
                                    <Link href="/orders" className="block px-4 py-2 text-sm text-text-muted hover:text-primary hover:bg-bg-elevated transition-colors">
                                        My Orders
                                    </Link>
                                    {isAdmin && (
                                        <Link href="/admin" className="block px-4 py-2 text-sm text-primary hover:bg-bg-elevated transition-colors">
                                            Admin Panel
                                        </Link>
                                    )}
                                    <hr className="my-1" style={{ borderColor: 'var(--color-border)' }} />
                                    <button
                                        onClick={() => signOut()}
                                        className="block w-full text-left px-4 py-2 text-sm text-error hover:bg-bg-elevated transition-colors"
                                    >
                                        Sign Out
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <Link
                                href="/login"
                                className="text-sm uppercase tracking-wider text-primary hover:text-primary-light transition-colors"
                            >
                                Sign In
                            </Link>
                        )}

                        {/* Mobile menu button */}
                        <button
                            className="md:hidden text-text-muted hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Search bar */}
                {searchOpen && (
                    <div className="pb-4 animate-fade-in">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                            <input
                                type="text"
                                placeholder="Search home decor..."
                                className="w-full pl-12 pr-4 py-3 rounded-lg text-sm outline-none transition-all"
                                style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                                autoFocus
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="md:hidden animate-fade-in" style={{ backgroundColor: 'var(--color-bg-surface)', borderTop: '1px solid var(--color-border)' }}>
                    <div className="px-4 py-6 space-y-4">
                        {[
                            { label: 'Shop', href: '/shop' },
                            { label: 'Rooms', href: '/categories' },
                            { label: 'New Arrivals', href: '/new-arrivals' },
                            { label: 'About', href: '/about' },
                        ].map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="block text-text-muted hover:text-primary transition-colors text-sm uppercase tracking-widest"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}
