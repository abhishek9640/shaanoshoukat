'use client';

import { useEffect, useState } from 'react';
import { Save, Eye, FileEdit, Image, Type, Sparkles } from 'lucide-react';
import { CMSBlock } from '@/types';
import api from '@/lib/api';

const cmsBlockTypes = [
    { key: 'hero_banner', label: 'Hero Banner', icon: Image, description: 'Main homepage hero section' },
    { key: 'featured_products', label: 'Featured Products', icon: Sparkles, description: 'Featured products showcase' },
    { key: 'category_highlights', label: 'Category Highlights', icon: Type, description: 'Category showcase section' },
    { key: 'promotional_banner', label: 'Promotional Banner', icon: FileEdit, description: 'Mid-page promotional section' },
    { key: 'testimonials', label: 'Testimonials', icon: Type, description: 'Customer testimonials carousel' },
    { key: 'seo_metadata', label: 'SEO Metadata', icon: Eye, description: 'Homepage SEO settings' },
];

export default function AdminCMSPage() {
    const [blocks, setBlocks] = useState<CMSBlock[]>([]);
    const [activeBlock, setActiveBlock] = useState<string | null>(null);
    const [editData, setEditData] = useState<any>({});
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchBlocks();
    }, []);

    const fetchBlocks = async () => {
        try {
            const { data } = await api.get('/cms');
            setBlocks(data.data || []);
        } catch {
            setBlocks([]);
        }
    };

    const handleSave = async (key: string) => {
        setSaving(true);
        try {
            await api.put(`/cms/${key}`, editData);
            await fetchBlocks();
            setActiveBlock(null);
        } catch (err) {
            alert('Failed to save content block');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                    CMS <span className="text-gold-gradient">Content Editor</span>
                </h1>
                <p className="text-text-muted text-sm mt-1">Manage your homepage content sections</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cmsBlockTypes.map((blockType) => {
                    const existing = blocks.find((b) => b.key === blockType.key);
                    const isActive = activeBlock === blockType.key;

                    return (
                        <div
                            key={blockType.key}
                            className="rounded-xl p-6 transition-all"
                            style={{
                                backgroundColor: 'var(--color-bg-surface)',
                                border: isActive ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                                boxShadow: isActive ? '0 0 20px rgba(212,175,55,0.1)' : undefined,
                            }}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(212,175,55,0.1)' }}>
                                        <blockType.icon className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-text">{blockType.label}</h3>
                                        <p className="text-text-dim text-xs">{blockType.description}</p>
                                    </div>
                                </div>
                                <span className={`text-xs px-2 py-1 rounded-full ${existing?.isActive ? 'bg-success/10 text-success' : 'bg-text-dim/10 text-text-dim'}`}>
                                    {existing ? 'Published' : 'Draft'}
                                </span>
                            </div>

                            {isActive ? (
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm text-text-muted mb-1">Title</label>
                                        <input
                                            type="text"
                                            value={editData.title || ''}
                                            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                                            className="w-full px-3 py-2 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary"
                                            style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                                        />
                                    </div>

                                    {blockType.key === 'seo_metadata' ? (
                                        <>
                                            <div>
                                                <label className="block text-sm text-text-muted mb-1">Meta Title</label>
                                                <input
                                                    type="text"
                                                    value={editData.seo?.metaTitle || ''}
                                                    onChange={(e) => setEditData({ ...editData, seo: { ...editData.seo, metaTitle: e.target.value } })}
                                                    className="w-full px-3 py-2 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary"
                                                    style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm text-text-muted mb-1">Meta Description</label>
                                                <textarea
                                                    value={editData.seo?.metaDescription || ''}
                                                    onChange={(e) => setEditData({ ...editData, seo: { ...editData.seo, metaDescription: e.target.value } })}
                                                    rows={3}
                                                    className="w-full px-3 py-2 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary resize-none"
                                                    style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                                                />
                                            </div>
                                        </>
                                    ) : (
                                        <div>
                                            <label className="block text-sm text-text-muted mb-1">Content (JSON)</label>
                                            <textarea
                                                value={typeof editData.content === 'string' ? editData.content : JSON.stringify(editData.content || {}, null, 2)}
                                                onChange={(e) => {
                                                    try {
                                                        setEditData({ ...editData, content: JSON.parse(e.target.value) });
                                                    } catch {
                                                        setEditData({ ...editData, content: e.target.value });
                                                    }
                                                }}
                                                rows={4}
                                                className="w-full px-3 py-2 rounded-lg text-sm font-mono outline-none focus:ring-1 focus:ring-primary resize-none"
                                                style={{ backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }}
                                            />
                                        </div>
                                    )}

                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleSave(blockType.key)}
                                            disabled={saving}
                                            className="flex items-center gap-2 px-4 py-2 rounded-lg text-bg text-sm font-medium transition-all hover:scale-105 disabled:opacity-50"
                                            style={{ background: 'var(--gradient-gold)' }}
                                        >
                                            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save'}
                                        </button>
                                        <button onClick={() => setActiveBlock(null)} className="px-4 py-2 rounded-lg text-text-muted text-sm hover:text-primary transition-colors" style={{ border: '1px solid var(--color-border)' }}>
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <button
                                    onClick={() => {
                                        setActiveBlock(blockType.key);
                                        setEditData(existing || { title: blockType.label, content: {}, isActive: true });
                                    }}
                                    className="w-full py-2 rounded-lg text-sm text-text-muted hover:text-primary hover:bg-bg-elevated transition-all"
                                    style={{ border: '1px solid var(--color-border)' }}
                                >
                                    <FileEdit className="w-4 h-4 inline mr-2" />
                                    Edit Content
                                </button>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
