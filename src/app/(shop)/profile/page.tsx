'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { User, Mail, Phone, MapPin, Loader2, Save, CheckCircle } from 'lucide-react';
import api from '@/lib/api';

interface ProfileData {
    name: string;
    email: string;
    phone: string;
}

export default function ProfilePage() {
    const { data: session, status: authStatus } = useSession();
    const router = useRouter();

    const [profile, setProfile] = useState<ProfileData>({ name: '', email: '', phone: '' });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (authStatus === 'unauthenticated') {
            router.push('/login');
            return;
        }
        if (authStatus !== 'authenticated') return;

        const fetchProfile = async () => {
            try {
                const { data } = await api.get('/auth/profile');
                const user = data.data;
                setProfile({ name: user.name || '', email: user.email || '', phone: user.phone || '' });
            } catch (err) {
                console.error('Failed to fetch profile', err);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [authStatus, router]);

    const handleSave = async () => {
        setSaving(true);
        setError('');
        setSaved(false);
        try {
            await api.put('/auth/profile', { name: profile.name, phone: profile.phone });
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to update profile');
        } finally {
            setSaving(false);
        }
    };

    if (authStatus === 'loading' || loading) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-16">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                        My <span className="text-gold-gradient">Profile</span>
                    </h1>
                    <p className="text-text-muted mt-2">Manage your account details</p>
                </div>

                <div className="rounded-xl p-8" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                    {/* Avatar */}
                    <div className="flex items-center gap-4 mb-8 pb-8" style={{ borderBottom: '1px solid var(--color-border)' }}>
                        <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold" style={{ backgroundColor: 'rgba(212,175,55,0.15)', color: 'var(--color-primary)' }}>
                            {profile.name ? profile.name[0].toUpperCase() : 'U'}
                        </div>
                        <div>
                            <p className="font-semibold text-lg">{profile.name || 'User'}</p>
                            <p className="text-text-muted text-sm">{profile.email}</p>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm text-text-muted mb-2">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
                                <input
                                    type="text"
                                    value={profile.name}
                                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                    className="w-full pl-11 pr-4 py-3 rounded-lg text-sm outline-none transition-all focus:ring-1 focus:ring-primary"
                                    style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm text-text-muted mb-2">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
                                <input
                                    type="email"
                                    value={profile.email}
                                    disabled
                                    className="w-full pl-11 pr-4 py-3 rounded-lg text-sm opacity-60 cursor-not-allowed"
                                    style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                                />
                            </div>
                            <p className="text-text-dim text-xs mt-1">Email cannot be changed</p>
                        </div>

                        <div>
                            <label className="block text-sm text-text-muted mb-2">Phone Number</label>
                            <div className="relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
                                <input
                                    type="tel"
                                    value={profile.phone}
                                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                                    placeholder="+91 98765 43210"
                                    className="w-full pl-11 pr-4 py-3 rounded-lg text-sm outline-none transition-all focus:ring-1 focus:ring-primary"
                                    style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                                />
                            </div>
                        </div>

                        {error && (
                            <p className="text-error text-sm">{error}</p>
                        )}

                        <button
                            onClick={handleSave}
                            disabled={saving}
                            className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-bg font-semibold text-sm uppercase tracking-wider transition-all hover:scale-[1.02] disabled:opacity-50"
                            style={{ background: 'var(--gradient-gold)' }}
                        >
                            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : saved ? <CheckCircle className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                            {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Changes'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
