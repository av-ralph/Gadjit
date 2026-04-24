import { Head, useForm, router } from '@inertiajs/react';
import { Plus, Pencil, Trash2, X, Package, Tag, DollarSign, Box, Search, Filter, MoreVertical, ExternalLink } from 'lucide-react';
import { useState, useMemo } from 'react';
import AppLayout from '@/layouts/app-layout';
import { formatPHP, getProductElectronicsImage, getImageSrc } from '@/lib/utils';
import * as products_routes from '@/routes/admin/products';

interface Props {
    products: any[];
    categories: any[];
}

export default function Index({ products, categories }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [newImagePreview, setNewImagePreview] = useState<string | null>(null);

    const { data, setData, post, patch, delete: destroy, processing, errors, reset } = useForm({
        category_id: '',
        name: '',
        description: '',
        price: '',
        stock_quantity: '',
        status: 'active',
        image: null as File | null,
    });

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                 product.slug.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === 'all' || product.category_id.toString() === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [products, searchQuery, selectedCategory]);

    const openCreateModal = () => {
        setEditingProduct(null);
        setImagePreview(null);
        setNewImagePreview(null);
        reset();
        setIsModalOpen(true);
    };

    const openEditModal = (product: any) => {
        setEditingProduct(product);
        setImagePreview(product.image ? getImageSrc(product.image) : null);
        setData({
            category_id: product.category_id.toString(),
            name: product.name,
            description: product.description || '',
            price: product.price.toString(),
            stock_quantity: product.stock_quantity.toString(),
            status: product.status,
            image: null,
        });
        setIsModalOpen(true);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingProduct) {
            router.patch(products_routes.update(editingProduct.id).url, data, {
                onSuccess: () => setIsModalOpen(false),
                forceFormData: true,
            });
        } else {
            post(products_routes.store().url, {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
                forceFormData: true,
            });
        }
    };

    const deleteProduct = (id: number) => {
        if (confirm('Are you sure you want to delete this product?')) {
            router.delete(products_routes.destroy(id).url);
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Products', href: '/admin/products' }]}>
            <Head title="Manage Products" />

            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-black text-[#0F172A] dark:text-[#E2E8F0] tracking-tight">Product Catalog</h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">Manage your inventory and product listings.</p>
                </div>
                <button
                    onClick={openCreateModal}
                    className="flex items-center justify-center gap-2 bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] px-6 py-3 rounded-xl hover:opacity-90 transition-all font-black uppercase tracking-widest text-xs shadow-sm"
                >
                    <Plus className="h-4 w-4" />
                    New Product
                </button>
            </div>

            {/* Filters & Search */}
            <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-4 mb-6 flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search products by name or slug..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-11 pr-4 py-2.5 bg-gray-50 dark:bg-[#0F172A] border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-[#E2E8F0]"
                    />
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <select 
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="pl-11 pr-10 py-2.5 bg-gray-50 dark:bg-[#0F172A] border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-[#E2E8F0] appearance-none font-bold"
                        >
                            <option value="all">All Categories</option>
                            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-[#0F172A]/50 border-b border-gray-100 dark:border-gray-800">
                                <th className="px-8 py-4 text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Product Info</th>
                                <th className="px-8 py-4 text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Category</th>
                                <th className="px-8 py-4 text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest text-center">Price</th>
                                <th className="px-8 py-4 text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest text-center">Inventory</th>
                                <th className="px-8 py-4 text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest text-center">Status</th>
                                <th className="px-8 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                            {filteredProducts.map((product) => (
                                <tr key={product.id} className="group hover:bg-gray-50/50 dark:hover:bg-[#0F172A]/30 transition-colors">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 rounded-xl bg-gray-100 dark:bg-[#0F172A] overflow-hidden border border-gray-100 dark:border-gray-800 flex items-center justify-center shrink-0">
                                                {product.image ? (
                                                    <img 
                                                        src={getImageSrc(product.image)} 
                                                        alt={product.name} 
                                                        className="h-full w-full object-contain group-hover:scale-110 transition-transform duration-300" 
                                                        onError={(e) => { (e.target as HTMLImageElement).src = getProductElectronicsImage(product); }}
                                                    />
                                                ) : (
                                                    <img 
                                                        src={getProductElectronicsImage(product)} 
                                                        alt={product.name} 
                                                        className="h-full w-full object-contain group-hover:scale-110 transition-transform duration-300" 
                                                    />
                                                )}
                                            </div>
                                            <div className="flex flex-col min-w-0">
                                                <span className="text-sm font-black text-[#0F172A] dark:text-[#E2E8F0] truncate group-hover:text-indigo-600 transition-colors">{product.name}</span>
                                                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter mt-0.5">ID: {product.slug}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className="px-2.5 py-1 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-lg text-[10px] font-black uppercase tracking-widest border border-indigo-100 dark:border-indigo-500/20">
                                            {product.category.name}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-center">
                                        <span className="text-sm font-black text-[#0F172A] dark:text-[#E2E8F0]">{formatPHP(product.price)}</span>
                                    </td>
                                    <td className="px-8 py-5 text-center">
                                        <div className="flex flex-col items-center gap-1">
                                            <span className={`text-sm font-black ${product.stock_quantity < 10 ? 'text-red-600' : 'text-[#0F172A] dark:text-[#E2E8F0]'}`}>
                                                {product.stock_quantity}
                                            </span>
                                            <div className="w-12 h-1 bg-gray-100 dark:bg-[#0F172A] rounded-full overflow-hidden">
                                                <div 
                                                    className={`h-full rounded-full ${product.stock_quantity < 10 ? 'bg-red-500' : product.stock_quantity < 20 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                                                    style={{ width: `${Math.min(product.stock_quantity, 100)}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-center">
                                        <span className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-widest rounded-lg border ${product.status === 'active' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/20' : 'bg-gray-50 dark:bg-gray-500/10 text-gray-500 dark:text-gray-400 border-gray-100 dark:border-gray-500/20'}`}>
                                            {product.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => openEditModal(product)}
                                                className="p-2 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-xl transition-colors"
                                                title="Edit Product"
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => deleteProduct(product.id)}
                                                className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors"
                                                title="Delete Product"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredProducts.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-8 py-20 text-center">
                                        <div className="flex flex-col items-center gap-4">
                                            <div className="p-4 bg-gray-50 dark:bg-[#0F172A] rounded-full">
                                                <Package className="h-10 w-10 text-gray-300" />
                                            </div>
                                            <div>
                                                <p className="text-lg font-black text-[#0F172A] dark:text-[#E2E8F0]">No products found</p>
                                                <p className="text-sm text-gray-500 font-medium">Try adjusting your search or filters.</p>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-[#1E293B] rounded-3xl shadow-2xl w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in duration-200 border border-white/10">
                        <div className="flex justify-between items-center px-8 py-6 border-b border-gray-50 dark:border-gray-800">
                            <div>
                                <h3 className="text-2xl font-black text-[#0F172A] dark:text-[#E2E8F0]">
                                    {editingProduct ? 'Edit Product' : 'Create New Product'}
                                </h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mt-0.5">Fill in the details below.</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 bg-gray-50 dark:bg-[#0F172A] rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <form onSubmit={submit} className="p-8 overflow-y-auto max-h-[75vh]">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Product Name</label>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className={`w-full px-4 py-3 bg-gray-50 dark:bg-[#0F172A] border-none rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all dark:text-[#E2E8F0] font-bold ${errors.name ? 'ring-2 ring-red-500' : ''}`}
                                            placeholder="e.g. MacBook Pro M3"
                                        />
                                        {errors.name && <p className="text-red-500 text-[10px] font-black uppercase mt-2 tracking-widest">{errors.name}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Category</label>
                                        <select
                                            value={data.category_id}
                                            onChange={(e) => setData('category_id', e.target.value)}
                                            className={`w-full px-4 py-3 bg-gray-50 dark:bg-[#0F172A] border-none rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all dark:text-[#E2E8F0] font-bold appearance-none ${errors.category_id ? 'ring-2 ring-red-500' : ''}`}
                                        >
                                            <option value="">Select a category</option>
                                            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                        </select>
                                        {errors.category_id && <p className="text-red-500 text-[10px] font-black uppercase mt-2 tracking-widest">{errors.category_id}</p>}
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Price (PHP)</label>
                                            <div className="relative">
                                                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    value={data.price}
                                                    onChange={(e) => setData('price', e.target.value)}
                                                    className={`w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-[#0F172A] border-none rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all dark:text-[#E2E8F0] font-black ${errors.price ? 'ring-2 ring-red-500' : ''}`}
                                                    placeholder="0.00"
                                                />
                                            </div>
                                            {errors.price && <p className="text-red-500 text-[10px] font-black uppercase mt-2 tracking-widest">{errors.price}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Stock</label>
                                            <div className="relative">
                                                <Box className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                                <input
                                                    type="number"
                                                    value={data.stock_quantity}
                                                    onChange={(e) => setData('stock_quantity', e.target.value)}
                                                    className={`w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-[#0F172A] border-none rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all dark:text-[#E2E8F0] font-black ${errors.stock_quantity ? 'ring-2 ring-red-500' : ''}`}
                                                    placeholder="0"
                                                />
                                            </div>
                                            {errors.stock_quantity && <p className="text-red-500 text-[10px] font-black uppercase mt-2 tracking-widest">{errors.stock_quantity}</p>}
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Description</label>
                                        <textarea
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0F172A] border-none rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all dark:text-[#E2E8F0] font-medium min-h-[120px] resize-none"
                                            placeholder="Enter product description..."
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3">Status</label>
                                        <div className="flex gap-2 p-1 bg-gray-50 dark:bg-[#0F172A] rounded-xl">
                                            <button
                                                type="button"
                                                onClick={() => setData('status', 'active')}
                                                className={`flex-1 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${data.status === 'active' ? 'bg-white dark:bg-[#1E293B] text-emerald-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                                            >
                                                Active
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setData('status', 'inactive')}
                                                className={`flex-1 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${data.status === 'inactive' ? 'bg-white dark:bg-[#1E293B] text-red-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                                            >
                                                Inactive
                                            </button>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Product Image</label>
                                        <div className="group relative h-32 flex flex-col items-center justify-center border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-2xl hover:border-indigo-500 dark:hover:border-indigo-500 transition-all bg-gray-50 dark:bg-[#0F172A] overflow-hidden">
                                            {(newImagePreview || imagePreview) ? (
                                                <div className="absolute inset-0 p-2">
                                                    <div className="relative h-full w-full bg-white dark:bg-[#1E293B] rounded-xl flex items-center justify-center overflow-hidden border border-gray-100 dark:border-gray-800">
                                                        <img 
                                                            src={newImagePreview || imagePreview || ''} 
                                                            className="h-full w-full object-contain" 
                                                        />
                                                        <button 
                                                            type="button"
                                                            onClick={() => {
                                                                setData('image', null);
                                                                setImagePreview(null);
                                                                setNewImagePreview(null);
                                                            }}
                                                            className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                                        >
                                                            <Trash2 className="h-3 w-3" />
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <label className="cursor-pointer flex flex-col items-center gap-2">
                                                    <div className="p-3 bg-white dark:bg-[#1E293B] rounded-xl shadow-sm text-indigo-600">
                                                        <Package className="h-5 w-5" />
                                                    </div>
                                                    <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Upload Photo</span>
                                                    <input
                                                        type="file"
                                                        onChange={(e) => {
                                                            const file = e.target.files ? e.target.files[0] : null;
                                                            setData('image', file);
                                                            setNewImagePreview(file ? URL.createObjectURL(file) : null);
                                                        }}
                                                        className="sr-only"
                                                    />
                                                </label>
                                            )}
                                        </div>
                                        {errors.image && <p className="text-red-500 text-[10px] font-black uppercase mt-2 tracking-widest">{errors.image}</p>}
                                    </div>
                                </div>
                            </div>
                            <div className="flex justify-end gap-4 pt-6 border-t border-gray-50 dark:border-gray-800">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-8 py-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-xs font-black uppercase tracking-widest transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-8 py-3 bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] rounded-xl hover:opacity-90 transition-all font-black uppercase tracking-widest text-xs shadow-lg disabled:opacity-50 flex items-center gap-2"
                                >
                                    {processing && <MoreVertical className="h-4 w-4 animate-spin" />}
                                    {editingProduct ? 'Update Product' : 'Create Product'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
