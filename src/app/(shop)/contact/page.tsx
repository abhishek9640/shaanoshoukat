'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Loader2, CheckCircle } from 'lucide-react';

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        // Simulate submission
        await new Promise(r => setTimeout(r, 1500));
        setSubmitting(false);
        setSubmitted(true);
        setForm({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="min-h-screen pt-24 pb-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-primary text-sm uppercase tracking-[0.3em] font-medium">Get in Touch</span>
                    <h1 className="text-4xl sm:text-5xl font-bold mt-2" style={{ fontFamily: 'var(--font-heading)' }}>
                        Contact <span className="text-gold-gradient">Us</span>
                    </h1>
                    <p className="text-text-muted mt-4 max-w-lg mx-auto">
                        Have a question about our products, need styling advice, or want to collaborate? We&apos;d love to hear from you.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* Contact Info */}
                    <div className="lg:col-span-2 space-y-6">
                        {[
                            { icon: MapPin, label: 'Visit Our Studio', value: '123 Design Avenue, Premium District\nMumbai, India 400001' },
                            { icon: Phone, label: 'Call Us', value: '+91 98765 43210' },
                            { icon: Mail, label: 'Email Us', value: 'hello@shaano-shoukat.com' },
                            { icon: Clock, label: 'Business Hours', value: 'Mon – Sat: 10:00 AM – 7:00 PM\nSunday: Closed' },
                        ].map(({ icon: Icon, label, value }) => (
                            <div key={label} className="rounded-xl p-6 transition-all duration-500 gold-glow" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(212,175,55,0.1)' }}>
                                        <Icon className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm mb-1">{label}</p>
                                        <p className="text-text-muted text-sm whitespace-pre-line">{value}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-3">
                        <div className="rounded-xl p-8" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                            {submitted ? (
                                <div className="text-center py-12">
                                    <CheckCircle className="w-16 h-16 text-success mx-auto mb-6" />
                                    <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                                        Message <span className="text-gold-gradient">Sent!</span>
                                    </h2>
                                    <p className="text-text-muted mb-6">We&apos;ll get back to you within 24 hours.</p>
                                    <button onClick={() => setSubmitted(false)} className="text-primary text-sm uppercase tracking-wider hover:text-primary-light transition-colors">
                                        Send Another Message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm text-text-muted mb-2">Your Name</label>
                                            <input
                                                type="text"
                                                required
                                                value={form.name}
                                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                                className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all focus:ring-1 focus:ring-primary"
                                                style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-text-muted mb-2">Email Address</label>
                                            <input
                                                type="email"
                                                required
                                                value={form.email}
                                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                                className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all focus:ring-1 focus:ring-primary"
                                                style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm text-text-muted mb-2">Subject</label>
                                        <input
                                            type="text"
                                            required
                                            value={form.subject}
                                            onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                            placeholder="Product inquiry, styling advice, collaboration..."
                                            className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all focus:ring-1 focus:ring-primary"
                                            style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-text-muted mb-2">Message</label>
                                        <textarea
                                            required
                                            rows={5}
                                            value={form.message}
                                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                                            placeholder="Tell us how we can help..."
                                            className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all focus:ring-1 focus:ring-primary resize-none"
                                            style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-bg font-semibold text-sm uppercase tracking-wider transition-all hover:scale-[1.02] disabled:opacity-50"
                                        style={{ background: 'var(--gradient-gold)' }}
                                    >
                                        {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                                        {submitting ? 'Sending...' : 'Send Message'}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
