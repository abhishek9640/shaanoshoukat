'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { Plus, Edit, Trash2, X, Loader2, FolderTree, Upload } from 'lucide-react';
import { Category } from '@/types';
import api from '@/lib/api';

interface CategoryForm {
    name: string;
    description: string;
    image: string;
    isActive: boolean;
}

const emptyForm: CategoryForm = { name: '', description: '', image: '', isActive: true };

export default function AdminCategoriesPage() {
    const { data: session } = useSession();
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState<CategoryForm>(emptyForm);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        if (session && (session?.user as any)?.accessToken) {
            localStorage.setItem('accessToken', (session.user as any).accessToken);
        }
    }, [session]);

    useEffect(() => { fetchCategories(); }, []);

    const fetchCategories = async () => {
        try {
            const { data } = await api.get('/categories');
            setCategories(data.data || []);
        } catch {
            setCategories([]);
        } finally {
            setLoading(false);
        }
    };

    const openAdd = () => { setForm(emptyForm); setEditingId(null); setError(''); setShowForm(true); };

    const openEdit = (cat: Category) => {
        setForm({
            name: cat.name,
            description: cat.description || '',
            image: cat.image || '',
            isActive: cat.isActive,
        });
        setEditingId(cat._id);
        setError('');
        setShowForm(true);
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        setError('');

        const formData = new FormData();
        formData.append('image', file);

        try {
            const { data } = await api.post('/upload/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            setForm({ ...form, image: data.data });
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to upload image');
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        const payload = {
            name: form.name,
            description: form.description || undefined,
            image: form.image || undefined,
            isActive: form.isActive,
        };

        try {
            if (editingId) {
                await api.put(`/categories/${editingId}`, payload);
            } else {
                await api.post('/categories', payload);
            }
            setShowForm(false);
            setLoading(true);
            fetchCategories();
        } catch (err: any) {
            setError(err.response?.data?.error?.message || err.response?.data?.message || 'Failed to save category');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Delete this category?')) return;
        try {
            await api.delete(`/categories/${id}`);
            setCategories(categories.filter(c => c._id !== id));
        } catch {
            alert('Failed to delete category');
        }
    };

    const inputStyles = { backgroundColor: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', color: 'var(--color-text)' };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                    Category <span className="text-gold-gradient">Management</span>
                </h1>
                <button onClick={openAdd} className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-bg text-sm font-semibold uppercase tracking-wider transition-all hover:scale-105" style={{ background: 'var(--gradient-gold)' }}>
                    <Plus className="w-4 h-4" /> Add Category
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {loading ? (
                    [...Array(6)].map((_, i) => (
                        <div key={i} className="h-32 rounded-xl animate-shimmer" style={{ backgroundColor: 'var(--color-bg-surface)' }} />
                    ))
                ) : categories.length > 0 ? (
                    categories.map((cat) => (
                        <div key={cat._id} className="rounded-xl p-5" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <h3 className="font-semibold text-text" style={{ fontFamily: 'var(--font-heading)' }}>{cat.name}</h3>
                                    <p className="text-text-muted text-xs mt-1">{cat.slug}</p>
                                    {cat.description && <p className="text-text-dim text-sm mt-2 line-clamp-2">{cat.description}</p>}
                                </div>
                                <span className={`text-xs px-2 py-0.5 rounded-full ml-2 ${cat.isActive ? 'bg-success/10 text-success' : 'bg-text-dim/10 text-text-dim'}`}>
                                    {cat.isActive ? 'Active' : 'Inactive'}
                                </span>
                            </div>
                            <div className="flex gap-2 mt-4 pt-3" style={{ borderTop: '1px solid var(--color-border)' }}>
                                <button onClick={() => openEdit(cat)} className="flex items-center gap-1 text-xs text-text-muted hover:text-primary transition-colors">
                                    <Edit className="w-3.5 h-3.5" /> Edit
                                </button>
                                <button onClick={() => handleDelete(cat._id)} className="flex items-center gap-1 text-xs text-text-muted hover:text-error transition-colors">
                                    <Trash2 className="w-3.5 h-3.5" /> Delete
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full text-center py-16 text-text-muted">
                        <FolderTree className="w-12 h-12 mx-auto mb-3 text-text-dim" />
                        <p>No categories yet. Add your first one!</p>
                    </div>
                )}
            </div>

            {/* Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}>
                    <div className="w-full max-w-md rounded-xl p-8" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                                {editingId ? 'Edit' : 'Add'} <span className="text-gold-gradient">Category</span>
                            </h2>
                            <button onClick={() => setShowForm(false)} className="p-2 rounded-lg text-text-muted hover:text-text"><X className="w-5 h-5" /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm text-text-muted mb-1">Name *</label>
                                <input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary" style={inputStyles} />
                            </div>
                            <div>
                                <label className="block text-sm text-text-muted mb-1">Description</label>
                                <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                                    className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary resize-none" style={inputStyles} />
                            </div>
                            <div>
                                <label className="block text-sm text-text-muted mb-1">Image URL</label>
                                <div className="flex gap-2">
                                    <input type="text" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })}
                                        className="flex-1 px-4 py-3 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary" style={inputStyles} />
                                    <label className="cursor-pointer flex items-center justify-center p-3 rounded-lg hover:bg-bg-elevated transition-colors border border-border">
                                        {uploading ? <Loader2 className="w-5 h-5 animate-spin text-primary" /> : <Upload className="w-5 h-5 text-text-muted" />}
                                        <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} disabled={uploading} />
                                    </label>
                                </div>
                            </div>
                            <label className="flex items-center gap-2 text-sm cursor-pointer">
                                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} className="accent-primary w-4 h-4" />
                                <span className="text-text-muted">Active</span>
                            </label>
                            {error && <p className="text-error text-sm p-3 rounded-lg" style={{ backgroundColor: 'rgba(244,67,54,0.1)' }}>{error}</p>}
                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-3 rounded-lg text-sm font-medium text-text-muted" style={{ border: '1px solid var(--color-border)' }}>Cancel</button>
                                <button type="submit" disabled={submitting} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-bg text-sm font-semibold uppercase tracking-wider disabled:opacity-50" style={{ background: 'var(--gradient-gold)' }}>
                                    {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                                    {submitting ? 'Saving...' : editingId ? 'Update' : 'Create'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
