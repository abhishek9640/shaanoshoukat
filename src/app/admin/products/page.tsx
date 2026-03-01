'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { Plus, Search, Edit, Trash2, Eye, X, Loader2, Upload } from 'lucide-react';
import { Product, Category } from '@/types';
import api from '@/lib/api';

interface ProductForm {
    name: string;
    description: string;
    shortDescription: string;
    price: string;
    comparePrice: string;
    stock: string;
    sku: string;
    category: string;
    featured: boolean;
    isActive: boolean;
    tags: string;
    images: string;
}

const emptyForm: ProductForm = {
    name: '', description: '', shortDescription: '', price: '', comparePrice: '',
    stock: '0', sku: '', category: '', featured: false, isActive: true, tags: '', images: '',
};

export default function AdminProductsPage() {
    const { data: session } = useSession();
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState<ProductForm>(emptyForm);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [uploading, setUploading] = useState(false);

    // Sync NextAuth token to localStorage for api interceptor
    useEffect(() => {
        if (session && (session?.user as any)?.accessToken) {
            localStorage.setItem('accessToken', (session.user as any).accessToken);
        }
    }, [session]);

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    const fetchProducts = async () => {
        try {
            const { data } = await api.get('/products/admin/all');
            setProducts(data.data || []);
        } catch {
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const { data } = await api.get('/categories');
            setCategories(data.data || []);
        } catch {
            setCategories([]);
        }
    };

    const openAdd = () => {
        setForm(emptyForm);
        setEditingId(null);
        setError('');
        setShowForm(true);
    };

    const openEdit = (product: Product) => {
        setForm({
            name: product.name,
            description: product.description,
            shortDescription: product.shortDescription || '',
            price: product.price.toString(),
            comparePrice: product.comparePrice?.toString() || '',
            stock: product.stock.toString(),
            sku: product.sku,
            category: typeof product.category === 'object' ? product.category._id : product.category,
            featured: product.featured,
            isActive: product.isActive,
            tags: product.tags.join(', '),
            images: product.images.join(', '),
        });
        setEditingId(product._id);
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

            const currentImages = form.images ? form.images.split(',').map(i => i.trim()).filter(Boolean) : [];
            const newImages = [...currentImages, data.data].join(', ');
            setForm({ ...form, images: newImages });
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
            description: form.description,
            shortDescription: form.shortDescription || undefined,
            price: parseFloat(form.price),
            comparePrice: form.comparePrice ? parseFloat(form.comparePrice) : undefined,
            stock: parseInt(form.stock) || 0,
            sku: form.sku,
            category: form.category,
            featured: form.featured,
            isActive: form.isActive,
            tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
            images: form.images ? form.images.split(',').map(i => i.trim()).filter(Boolean) : [],
        };

        try {
            if (editingId) {
                await api.put(`/products/${editingId}`, payload);
            } else {
                await api.post('/products', payload);
            }
            setShowForm(false);
            setForm(emptyForm);
            setEditingId(null);
            setLoading(true);
            fetchProducts();
        } catch (err: any) {
            setError(err.response?.data?.error?.message || err.response?.data?.message || 'Failed to save product. Check that all required fields are filled.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;
        try {
            await api.delete(`/products/${id}`);
            setProducts(products.filter((p) => p._id !== id));
        } catch {
            alert('Failed to delete product');
        }
    };

    const filtered = products.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase())
    );

    const inputStyles = {
        backgroundColor: 'var(--color-bg-elevated)',
        border: '1px solid var(--color-border)',
        color: 'var(--color-text)',
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                    Product <span className="text-gold-gradient">Management</span>
                </h1>
                <button
                    onClick={openAdd}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-bg text-sm font-semibold uppercase tracking-wider transition-all hover:scale-105"
                    style={{ background: 'var(--gradient-gold)' }}
                >
                    <Plus className="w-4 h-4" /> Add Product
                </button>
            </div>

            {/* Search */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                    type="text"
                    placeholder="Search by name or SKU..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary"
                    style={inputStyles}
                />
            </div>

            {/* Table */}
            <div className="rounded-xl overflow-hidden" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                <table className="w-full">
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                            <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-text-muted font-medium">Product</th>
                            <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-text-muted font-medium">SKU</th>
                            <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-text-muted font-medium">Price</th>
                            <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-text-muted font-medium">Stock</th>
                            <th className="text-left px-6 py-4 text-xs uppercase tracking-wider text-text-muted font-medium">Status</th>
                            <th className="text-right px-6 py-4 text-xs uppercase tracking-wider text-text-muted font-medium">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            [...Array(5)].map((_, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                    {[...Array(6)].map((_, j) => (
                                        <td key={j} className="px-6 py-4"><div className="h-4 rounded animate-shimmer" /></td>
                                    ))}
                                </tr>
                            ))
                        ) : filtered.length > 0 ? (
                            filtered.map((product) => (
                                <tr key={product._id} className="hover:bg-bg-elevated transition-colors" style={{ borderBottom: '1px solid var(--color-border)' }}>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg shrink-0 flex items-center justify-center text-xs" style={{ backgroundColor: 'var(--color-bg-elevated)' }}>
                                                {product.images[0] ? '📷' : '📦'}
                                            </div>
                                            <span className="text-sm text-text font-medium">{product.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-text-muted">{product.sku}</td>
                                    <td className="px-6 py-4 text-sm text-primary font-medium">₹{product.price.toLocaleString()}</td>
                                    <td className="px-6 py-4">
                                        <span className={`text-xs px-2 py-1 rounded-full ${product.stock === 0 ? 'bg-error/10 text-error' : product.stock <= 10 ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'}`}>
                                            {product.stock}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`text-xs px-2 py-1 rounded-full ${product.isActive ? 'bg-success/10 text-success' : 'bg-text-dim/10 text-text-dim'}`}>
                                            {product.isActive ? 'Active' : 'Draft'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <button onClick={() => openEdit(product)} className="p-2 rounded-lg text-text-muted hover:text-primary hover:bg-primary/10 transition-colors" aria-label="Edit">
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => handleDelete(product._id)} className="p-2 rounded-lg text-text-muted hover:text-error hover:bg-error/10 transition-colors" aria-label="Delete">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6} className="px-6 py-16 text-center text-text-muted">No products found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Add/Edit Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}>
                    <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl p-8" style={{ backgroundColor: 'var(--color-bg-surface)', border: '1px solid var(--color-border)' }}>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                                {editingId ? 'Edit' : 'Add'} <span className="text-gold-gradient">Product</span>
                            </h2>
                            <button onClick={() => setShowForm(false)} className="p-2 rounded-lg text-text-muted hover:text-text transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Name */}
                            <div>
                                <label className="block text-sm text-text-muted mb-1">Product Name *</label>
                                <input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary" style={inputStyles} />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm text-text-muted mb-1">Description *</label>
                                <textarea required rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                                    className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary resize-none" style={inputStyles} />
                            </div>

                            {/* Short Description */}
                            <div>
                                <label className="block text-sm text-text-muted mb-1">Short Description</label>
                                <input type="text" value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                                    className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary" style={inputStyles} />
                            </div>

                            {/* Price + Compare Price */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-text-muted mb-1">Price (₹) *</label>
                                    <input required type="number" step="0.01" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
                                        className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary" style={inputStyles} />
                                </div>
                                <div>
                                    <label className="block text-sm text-text-muted mb-1">Compare Price (₹)</label>
                                    <input type="number" step="0.01" min="0" value={form.comparePrice} onChange={(e) => setForm({ ...form, comparePrice: e.target.value })}
                                        className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary" style={inputStyles} />
                                </div>
                            </div>

                            {/* SKU + Stock */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-text-muted mb-1">SKU *</label>
                                    <input required type="text" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })}
                                        className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary" style={inputStyles} />
                                </div>
                                <div>
                                    <label className="block text-sm text-text-muted mb-1">Stock *</label>
                                    <input required type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })}
                                        className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary" style={inputStyles} />
                                </div>
                            </div>

                            {/* Category */}
                            <div>
                                <label className="block text-sm text-text-muted mb-1">Category *</label>
                                <select required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                                    className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary" style={inputStyles}>
                                    <option value="">Select category...</option>
                                    {categories.map((cat) => (
                                        <option key={cat._id} value={cat._id}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Tags */}
                            <div>
                                <label className="block text-sm text-text-muted mb-1">Tags (comma separated)</label>
                                <input type="text" placeholder="e.g. modern, handcrafted, brass" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })}
                                    className="w-full px-4 py-3 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary" style={inputStyles} />
                            </div>

                            {/* Images */}
                            <div>
                                <label className="block text-sm text-text-muted mb-1">Image URLs (comma separated)</label>
                                <div className="flex gap-2">
                                    <input type="text" placeholder="https://example.com/image1.jpg, https://..." value={form.images} onChange={(e) => setForm({ ...form, images: e.target.value })}
                                        className="flex-1 px-4 py-3 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary" style={inputStyles} />
                                    <label className="cursor-pointer flex items-center justify-center p-3 rounded-lg hover:bg-bg-elevated transition-colors border border-border">
                                        {uploading ? <Loader2 className="w-5 h-5 animate-spin text-primary" /> : <Upload className="w-5 h-5 text-text-muted" />}
                                        <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} disabled={uploading} />
                                    </label>
                                </div>
                            </div>

                            {/* Toggles */}
                            <div className="flex gap-8">
                                <label className="flex items-center gap-2 text-sm cursor-pointer">
                                    <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                                        className="accent-primary w-4 h-4" />
                                    <span className="text-text-muted">Featured</span>
                                </label>
                                <label className="flex items-center gap-2 text-sm cursor-pointer">
                                    <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                                        className="accent-primary w-4 h-4" />
                                    <span className="text-text-muted">Active</span>
                                </label>
                            </div>

                            {/* Error */}
                            {error && (
                                <p className="text-error text-sm p-3 rounded-lg" style={{ backgroundColor: 'rgba(244,67,54,0.1)' }}>{error}</p>
                            )}

                            {/* Actions */}
                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={() => setShowForm(false)}
                                    className="flex-1 py-3 rounded-lg text-sm font-medium text-text-muted transition-colors hover:text-text"
                                    style={{ border: '1px solid var(--color-border)' }}>
                                    Cancel
                                </button>
                                <button type="submit" disabled={submitting}
                                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-bg text-sm font-semibold uppercase tracking-wider transition-all hover:scale-[1.02] disabled:opacity-50"
                                    style={{ background: 'var(--gradient-gold)' }}>
                                    {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                                    {submitting ? 'Saving...' : editingId ? 'Update Product' : 'Create Product'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
