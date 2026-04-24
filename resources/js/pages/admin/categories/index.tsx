import { Head, useForm } from '@inertiajs/react';
import { Plus, Pencil, Trash2, X, Tag, FolderOpen, MoreVertical, Search } from 'lucide-react';
import { useState, useMemo } from 'react';
import AppLayout from '@/layouts/app-layout';
import * as categories_routes from '@/routes/admin/categories';

interface Props {
    categories: any[];
}

export default function Index({ categories }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<any>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const { data, setData, post, patch, delete: destroy, processing, errors, reset } = useForm({
        name: '',
        description: '',
    });

    const filteredCategories = useMemo(() => {
        return categories.filter(category => 
            category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            category.slug.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [categories, searchQuery]);

    const openCreateModal = () => {
        setEditingCategory(null);
        reset();
        setIsModalOpen(true);
    };

    const openEditModal = (category: any) => {
        setEditingCategory(category);
        setData({
            name: category.name,
            description: category.description || '',
        });
        setIsModalOpen(true);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingCategory) {
            patch(categories_routes.update(editingCategory.id).url, {
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            post(categories_routes.store().url, {
                onSuccess: () => {
                    setIsModalOpen(false);
                    reset();
                },
            });
        }
    };

    const deleteCategory = (id: number) => {
        if (confirm('Are you sure you want to delete this category? All related products will be affected.')) {
            destroy(categories_routes.destroy(id).url);
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Categories', href: '/admin/categories' }]}>
            <Head title="Manage Categories" />

            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-black text-[#0F172A] dark:text-[#E2E8F0] tracking-tight">Categories</h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">Organize your products into logical groups.</p>
                </div>
                <button
                    onClick={openCreateModal}
                    className="flex items-center justify-center gap-2 bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] px-6 py-3 rounded-xl hover:opacity-90 transition-all font-black uppercase tracking-widest text-xs shadow-sm"
                >
                    <Plus className="h-4 w-4" />
                    New Category
                </button>
            </div>

            {/* Search Bar */}
            <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-4 mb-6">
                <div className="relative max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search categories..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-11 pr-4 py-2.5 bg-gray-50 dark:bg-[#0F172A] border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-[#E2E8F0]"
                    />
                </div>
            </div>

            <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-[#0F172A]/50 border-b border-gray-100 dark:border-gray-800">
                                <th className="px-8 py-4 text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Category Name</th>
                                <th className="px-8 py-4 text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Identifier (Slug)</th>
                                <th className="px-8 py-4 text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Description</th>
                                <th className="px-8 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                            {filteredCategories.map((category) => (
                                <tr key={category.id} className="group hover:bg-gray-50/50 dark:hover:bg-[#0F172A]/30 transition-colors">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2.5 bg-indigo-50 dark:bg-indigo-500/10 rounded-lg text-indigo-600 dark:text-indigo-400">
                                                <Tag className="h-4 w-4" />
                                            </div>
                                            <span className="text-sm font-black text-[#0F172A] dark:text-[#E2E8F0] group-hover:text-indigo-600 transition-colors">{category.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest bg-gray-50 dark:bg-[#0F172A] px-2 py-1 rounded">
                                            {category.slug}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5">
                                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium line-clamp-1 max-w-xs italic">
                                            {category.description || 'No description provided.'}
                                        </p>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => openEditModal(category)}
                                                className="p-2 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-xl transition-colors"
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => deleteCategory(category.id)}
                                                className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredCategories.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="px-8 py-20 text-center">
                                        <div className="flex flex-col items-center gap-4">
                                            <div className="p-4 bg-gray-50 dark:bg-[#0F172A] rounded-full">
                                                <FolderOpen className="h-10 w-10 text-gray-300" />
                                            </div>
                                            <div>
                                                <p className="text-lg font-black text-[#0F172A] dark:text-[#E2E8F0]">No categories found</p>
                                                <p className="text-sm text-gray-500 font-medium">Add a new category to get started.</p>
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
                    <div className="bg-white dark:bg-[#1E293B] rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200 border border-white/10">
                        <div className="flex justify-between items-center px-8 py-6 border-b border-gray-50 dark:border-gray-800">
                            <div>
                                <h3 className="text-xl font-black text-[#0F172A] dark:text-[#E2E8F0]">
                                    {editingCategory ? 'Edit Category' : 'New Category'}
                                </h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mt-0.5">Fill in category details.</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 bg-gray-50 dark:bg-[#0F172A] rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <form onSubmit={submit} className="p-8 space-y-6">
                            <div>
                                <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Category Name</label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className={`w-full px-4 py-3 bg-gray-50 dark:bg-[#0F172A] border-none rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all dark:text-[#E2E8F0] font-bold ${errors.name ? 'ring-2 ring-red-500' : ''}`}
                                    placeholder="e.g. Electronics"
                                />
                                {errors.name && <p className="text-red-500 text-[10px] font-black uppercase mt-2 tracking-widest">{errors.name}</p>}
                            </div>
                            <div>
                                <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">Description</label>
                                <textarea
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0F172A] border-none rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all dark:text-[#E2E8F0] font-medium min-h-[120px] resize-none"
                                    placeholder="Briefly describe this category..."
                                />
                            </div>
                            <div className="flex justify-end gap-4 pt-4 border-t border-gray-50 dark:border-gray-800">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-6 py-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-xs font-black uppercase tracking-widest transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-8 py-3 bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A] rounded-xl hover:opacity-90 transition-all font-black uppercase tracking-widest text-xs shadow-lg disabled:opacity-50 flex items-center gap-2"
                                >
                                    {processing && <MoreVertical className="h-4 w-4 animate-spin" />}
                                    {editingCategory ? 'Update' : 'Create'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
