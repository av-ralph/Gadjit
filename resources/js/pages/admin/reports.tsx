import { Head, Link } from '@inertiajs/react';
import { BarChart3, CircleDollarSign, ClipboardList, Mail, Package, ShoppingBag } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { formatPHP } from '@/lib/utils';

interface SalesSummary {
    grossRevenue: number;
    averageOrderValue: number;
    paidOrders: number;
    newInquiries: number;
}

interface OrderStatusItem {
    status: string;
    total: number;
}

interface TopProduct {
    id: number;
    name: string;
    price: number;
    order_items_count: number;
    category?: {
        name: string;
    };
}

interface Inquiry {
    id: number;
    name: string;
    email: string;
    phone?: string | null;
    company?: string | null;
    interest: string;
    budget: string;
    message: string;
    created_at: string;
}

interface Props {
    salesSummary: SalesSummary;
    orderStatusBreakdown: OrderStatusItem[];
    topProducts: TopProduct[];
    recentInquiries: Inquiry[];
}

const statusColors: Record<string, string> = {
    pending: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/20',
    processing: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/20',
    shipped: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/20',
    delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/20',
    cancelled: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/20',
};

export default function Reports({ salesSummary, orderStatusBreakdown, topProducts, recentInquiries }: Props) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Reports', href: '/admin/reports' }]}>
            <Head title="Reports" />

            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-[#0F172A] dark:text-[#E2E8F0]">Reports & Insights</h1>
                    <p className="font-medium text-gray-500 dark:text-gray-400">
                        Track sales performance, fulfillment health, and the inbound leads coming from the new landing page.
                    </p>
                </div>
                <div className="flex gap-3">
                    <Link
                        href="/admin/orders"
                        className="rounded-xl border border-gray-200 px-4 py-2 text-xs font-black uppercase tracking-widest text-[#0F172A] transition hover:bg-gray-50 dark:border-gray-700 dark:text-[#E2E8F0] dark:hover:bg-[#0F172A]"
                    >
                        View Orders
                    </Link>
                    <Link
                        href="/admin/products"
                        className="rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-black uppercase tracking-widest text-white transition hover:opacity-90 dark:bg-white dark:text-[#0F172A]"
                    >
                        Manage Products
                    </Link>
                </div>
            </div>

            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                <SummaryCard icon={CircleDollarSign} title="Gross Revenue" value={formatPHP(salesSummary.grossRevenue)} accent="emerald" />
                <SummaryCard icon={ShoppingBag} title="Paid Orders" value={salesSummary.paidOrders.toString()} accent="blue" />
                <SummaryCard icon={BarChart3} title="Average Order" value={formatPHP(salesSummary.averageOrderValue || 0)} accent="indigo" />
                <SummaryCard icon={Mail} title="Landing Inquiries" value={salesSummary.newInquiries.toString()} accent="orange" />
            </div>

            <div className="mb-8 grid grid-cols-1 gap-8 xl:grid-cols-[0.95fr_1.05fr]">
                <section className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-[#1E293B]">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-black text-[#0F172A] dark:text-[#E2E8F0]">Order Status Breakdown</h2>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Current fulfillment mix across all orders.</p>
                        </div>
                        <ClipboardList className="h-5 w-5 text-gray-400" />
                    </div>

                    <div className="space-y-4">
                        {orderStatusBreakdown.map((item) => (
                            <div key={item.status} className="rounded-2xl border border-gray-100 bg-gray-50/80 p-4 dark:border-gray-800 dark:bg-[#0F172A]/60">
                                <div className="mb-3 flex items-center justify-between gap-4">
                                    <span className={`rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] ${statusColors[item.status] || 'border-gray-200 bg-gray-100 text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300'}`}>
                                        {item.status}
                                    </span>
                                    <span className="text-lg font-black text-[#0F172A] dark:text-[#E2E8F0]">{item.total}</span>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-white dark:bg-[#1E293B]">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400"
                                        style={{ width: `${Math.max((item.total / Math.max(...orderStatusBreakdown.map((entry) => entry.total), 1)) * 100, 10)}%` }}
                                    />
                                </div>
                            </div>
                        ))}

                        {orderStatusBreakdown.length === 0 ? (
                            <EmptyBlock
                                icon={ShoppingBag}
                                title="No order data yet"
                                description="Once customers place orders, status tracking will show up here."
                            />
                        ) : null}
                    </div>
                </section>

                <section className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-[#1E293B]">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-black text-[#0F172A] dark:text-[#E2E8F0]">Top Performing Products</h2>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Best sellers based on linked order items.</p>
                        </div>
                        <Package className="h-5 w-5 text-gray-400" />
                    </div>

                    <div className="space-y-4">
                        {topProducts.map((product, index) => (
                            <div key={product.id} className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50/80 p-4 dark:border-gray-800 dark:bg-[#0F172A]/60">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-sm font-black text-indigo-600 shadow-sm dark:bg-[#1E293B] dark:text-indigo-300">
                                    #{index + 1}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-black text-[#0F172A] dark:text-[#E2E8F0]">{product.name}</p>
                                    <p className="mt-1 text-xs font-medium text-gray-500 dark:text-gray-400">
                                        {product.category?.name ?? 'Uncategorized'} · {formatPHP(product.price)}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-black text-[#0F172A] dark:text-[#E2E8F0]">{product.order_items_count}</p>
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500">sales</p>
                                </div>
                            </div>
                        ))}

                        {topProducts.length === 0 ? (
                            <EmptyBlock
                                icon={Package}
                                title="No product sales yet"
                                description="This panel will populate as soon as orders start coming in."
                            />
                        ) : null}
                    </div>
                </section>
            </div>

            <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-[#1E293B]">
                <div className="flex flex-col gap-2 border-b border-gray-100 px-8 py-6 dark:border-gray-800 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-xl font-black text-[#0F172A] dark:text-[#E2E8F0]">Recent Landing Inquiries</h2>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            Fresh leads submitted from the public homepage inquiry form.
                        </p>
                    </div>
                    <div className="rounded-xl bg-orange-50 px-3 py-2 text-xs font-black uppercase tracking-[0.2em] text-orange-700 dark:bg-orange-500/10 dark:text-orange-300">
                        {recentInquiries.length} shown
                    </div>
                </div>

                {recentInquiries.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left">
                            <thead>
                                <tr className="bg-gray-50 dark:bg-[#0F172A]/50">
                                    <th className="px-8 py-4 text-[11px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500">Contact</th>
                                    <th className="px-8 py-4 text-[11px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500">Interest</th>
                                    <th className="px-8 py-4 text-[11px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500">Budget</th>
                                    <th className="px-8 py-4 text-[11px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500">Message</th>
                                    <th className="px-8 py-4 text-[11px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500">Received</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                {recentInquiries.map((inquiry) => (
                                    <tr key={inquiry.id} className="align-top transition hover:bg-gray-50/70 dark:hover:bg-[#0F172A]/30">
                                        <td className="px-8 py-5">
                                            <div className="min-w-[180px]">
                                                <p className="text-sm font-black text-[#0F172A] dark:text-[#E2E8F0]">{inquiry.name}</p>
                                                <p className="mt-1 text-xs font-medium text-gray-500 dark:text-gray-400">{inquiry.email}</p>
                                                <p className="mt-1 text-xs font-medium text-gray-500 dark:text-gray-400">
                                                    {inquiry.company || inquiry.phone || 'No extra contact details'}
                                                </p>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                                                {inquiry.interest}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5 text-sm font-bold text-[#0F172A] dark:text-[#E2E8F0]">{inquiry.budget}</td>
                                        <td className="px-8 py-5">
                                            <p className="max-w-xl text-sm leading-6 text-gray-600 dark:text-gray-300">{inquiry.message}</p>
                                        </td>
                                        <td className="px-8 py-5 text-sm font-medium text-gray-500 dark:text-gray-400">
                                            {new Date(inquiry.created_at).toLocaleDateString(undefined, {
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric',
                                            })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="p-10">
                        <EmptyBlock
                            icon={Mail}
                            title="No inquiries yet"
                            description="Landing page submissions will appear here once visitors start reaching out."
                        />
                    </div>
                )}
            </section>
        </AppLayout>
    );
}

function SummaryCard({
    icon: Icon,
    title,
    value,
    accent,
}: {
    icon: typeof CircleDollarSign;
    title: string;
    value: string;
    accent: 'emerald' | 'blue' | 'indigo' | 'orange';
}) {
    const accentClasses = {
        emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300',
        blue: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300',
        indigo: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300',
        orange: 'bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-300',
    };

    return (
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-[#1E293B]">
            <div className="mb-4 flex items-start justify-between gap-4">
                <div className={`rounded-2xl p-3 ${accentClasses[accent]}`}>
                    <Icon className="h-5 w-5" />
                </div>
                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500">snapshot</span>
            </div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500">{title}</p>
            <p className="mt-2 text-2xl font-black tracking-tight text-[#0F172A] dark:text-[#E2E8F0]">{value}</p>
        </div>
    );
}

function EmptyBlock({
    icon: Icon,
    title,
    description,
}: {
    icon: typeof Mail;
    title: string;
    description: string;
}) {
    return (
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-gray-200 px-6 py-10 text-center dark:border-gray-700">
            <div className="rounded-full bg-gray-100 p-4 text-gray-400 dark:bg-[#0F172A] dark:text-gray-500">
                <Icon className="h-7 w-7" />
            </div>
            <div>
                <p className="text-lg font-black text-[#0F172A] dark:text-[#E2E8F0]">{title}</p>
                <p className="mt-1 text-sm font-medium text-gray-500 dark:text-gray-400">{description}</p>
            </div>
        </div>
    );
}
