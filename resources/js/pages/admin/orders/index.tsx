import { Head, Link } from '@inertiajs/react';
import { Eye, Clock, CheckCircle, Truck, XCircle, ChevronRight, Search, Filter, ShoppingBag } from 'lucide-react';
import { useState, useMemo } from 'react';
import AppLayout from '@/layouts/app-layout';
import { formatPHP } from '@/lib/utils';
import * as orders_routes from '@/routes/admin/orders';

interface Props {
    orders: any[];
}

export default function Index({ orders }: Props) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedStatus, setSelectedStatus] = useState<string>('all');

    const filteredOrders = useMemo(() => {
        return orders.filter(order => {
            const matchesSearch = order.id.toString().includes(searchQuery) || 
                                 order.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                 order.user.email.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus;
            return matchesSearch && matchesStatus;
        });
    }, [orders, searchQuery, selectedStatus]);

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'pending': return 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-500/20';
            case 'processing': return 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-500/20';
            case 'shipped': return 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-100 dark:border-indigo-500/20';
            case 'delivered': return 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/20';
            case 'cancelled': return 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border-red-100 dark:border-red-500/20';
            default: return 'bg-gray-50 dark:bg-gray-500/10 text-gray-500 dark:text-gray-400 border-gray-100 dark:border-gray-500/20';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'pending': return <Clock className="h-3.5 w-3.5" />;
            case 'processing': return <Clock className="h-3.5 w-3.5" />;
            case 'shipped': return <Truck className="h-3.5 w-3.5" />;
            case 'delivered': return <CheckCircle className="h-3.5 w-3.5" />;
            case 'cancelled': return <XCircle className="h-3.5 w-3.5" />;
            default: return null;
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Orders', href: '/admin/orders' }]}>
            <Head title="Manage Orders" />

            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-black text-[#0F172A] dark:text-[#E2E8F0] tracking-tight">Order Management</h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">Track and process your store's customer transactions.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="px-4 py-2 bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20 rounded-xl flex items-center gap-2">
                        <ShoppingBag className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                        <span className="text-sm font-bold text-indigo-700 dark:text-indigo-300">{orders.length} Total Orders</span>
                    </div>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-4 mb-6 flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search orders by ID, customer name or email..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-11 pr-4 py-2.5 bg-gray-50 dark:bg-[#0F172A] border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-[#E2E8F0]"
                    />
                </div>
                <div className="flex gap-4">
                    <div className="relative">
                        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <select 
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                            className="pl-11 pr-10 py-2.5 bg-gray-50 dark:bg-[#0F172A] border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 dark:text-[#E2E8F0] appearance-none font-bold"
                        >
                            <option value="all">All Statuses</option>
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-[#0F172A]/50 border-b border-gray-100 dark:border-gray-800">
                                <th className="px-8 py-4 text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Order Reference</th>
                                <th className="px-8 py-4 text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Customer Info</th>
                                <th className="px-8 py-4 text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest text-center">Transaction Amount</th>
                                <th className="px-8 py-4 text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest text-center">Fulfillment Status</th>
                                <th className="px-8 py-4 text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Order Date</th>
                                <th className="px-8 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                            {filteredOrders.map((order) => (
                                <tr key={order.id} className="group hover:bg-gray-50/50 dark:hover:bg-[#0F172A]/30 transition-colors">
                                    <td className="px-8 py-5">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-black text-indigo-600 dark:text-indigo-400">#ORD-{order.id.toString().padStart(4, '0')}</span>
                                            <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-tighter mt-0.5">Payment: {order.payment_method}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex flex-col min-w-0">
                                            <span className="text-sm font-black text-[#0F172A] dark:text-[#E2E8F0] truncate group-hover:text-indigo-600 transition-colors">{order.user.name}</span>
                                            <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5 mt-0.5">{order.user.email}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-center">
                                        <span className="text-sm font-black text-[#0F172A] dark:text-[#E2E8F0]">{formatPHP(order.total_amount)}</span>
                                    </td>
                                    <td className="px-8 py-5 text-center">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-black border ${getStatusStyle(order.status)} uppercase tracking-widest`}>
                                            {getStatusIcon(order.status)}
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-sm text-gray-500 dark:text-gray-400 font-bold uppercase tracking-tighter">
                                        {new Date(order.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <Link
                                            href={orders_routes.show(order.id).url}
                                            className="inline-flex items-center gap-2 text-xs font-black text-indigo-600 hover:text-indigo-700 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all"
                                        >
                                            Details
                                            <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                            {filteredOrders.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-8 py-20 text-center">
                                        <div className="flex flex-col items-center gap-4">
                                            <div className="p-4 bg-gray-50 dark:bg-[#0F172A] rounded-full text-gray-300">
                                                <ShoppingBag className="h-10 w-10" />
                                            </div>
                                            <div>
                                                <p className="text-lg font-black text-[#0F172A] dark:text-[#E2E8F0]">No orders found</p>
                                                <p className="text-sm text-gray-500 font-medium">Adjust your search or filters to find what you're looking for.</p>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
