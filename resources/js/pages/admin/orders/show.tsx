import { Head, useForm, Link } from '@inertiajs/react';
import { Package, Truck, User, CreditCard, ArrowLeft, CheckCircle, Clock, XCircle } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { getImageSrc, getProductElectronicsImage } from '@/lib/utils';
import { formatPHP } from '@/lib/utils';
import * as orders_routes from '@/routes/admin/orders';

interface Props {
    order: any;
}

export default function Show({ order }: Props) {
    const { data, setData, patch, processing } = useForm({
        status: order.status,
    });

    const updateStatus = (e: React.FormEvent) => {
        e.preventDefault();
        patch(orders_routes.updateStatus(order.id).url);
    };

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'processing': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'shipped': return 'bg-indigo-100 text-indigo-700 border-indigo-200';
            case 'delivered': return 'bg-green-100 text-green-700 border-green-200';
            case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    return (
        <AppLayout breadcrumbs={[
            { label: 'Orders', href: orders_routes.index().url },
            { label: `#ORD-${order.id}`, href: orders_routes.show(order.id).url }
        ]}>
            <Head title={`Order #ORD-${order.id}`} />

            <div className="flex justify-between items-center mb-8">
                <Link
                    href={orders_routes.index().url}
                    className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition-colors font-bold"
                >
                    <ArrowLeft className="h-5 w-5" />
                    Back to Orders
                </Link>
                <div className="flex items-center gap-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${getStatusStyle(order.status)} uppercase tracking-wider`}>
                        {order.status}
                    </span>
                    <form onSubmit={updateStatus} className="flex items-center gap-3">
                        <select
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                            className="text-sm border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors shadow-sm disabled:opacity-50"
                        >
                            Update Status
                        </button>
                    </form>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Order Details */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex items-center gap-2">
                            <Package className="h-5 w-5 text-indigo-600" />
                            <h3 className="text-lg font-bold text-gray-900">Order Items</h3>
                        </div>
                        <div className="divide-y divide-gray-100">
                            {order.items.map((item: any) => (
                                <div key={item.id} className="p-6 flex items-center gap-4 hover:bg-gray-50 transition-colors">
                                    <div className="h-16 w-16 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 flex items-center justify-center shrink-0">
                                        {item.product.image ? (
                                            <img src={getImageSrc(item.product.image)} alt={item.product.name} className="h-full w-full object-contain" loading="lazy" />
                                        ) : (
                                            <img src={getProductElectronicsImage(item.product)} alt={item.product.name} className="h-full w-full object-contain" loading="lazy" />
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-bold text-gray-900 truncate">{item.product.name}</h4>
                                        <p className="text-xs text-gray-500">Qty: {item.quantity} x {formatPHP(item.price)}</p>
                                    </div>
                                    <div className="text-sm font-bold text-gray-900">
                                        {formatPHP(item.quantity * item.price)}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-6 bg-gray-50 flex justify-between items-center">
                            <span className="text-sm font-bold text-gray-600">Total Amount</span>
                            <span className="text-xl font-black text-gray-900">{formatPHP(order.total_amount)}</span>
                        </div>
                    </div>
                </div>

                {/* Customer & Shipping Info */}
                <div className="space-y-8">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex items-center gap-2">
                            <User className="h-5 w-5 text-indigo-600" />
                            <h3 className="text-lg font-bold text-gray-900">Customer Details</h3>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Name</p>
                                <p className="text-sm font-bold text-gray-900">{order.user.name}</p>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Email</p>
                                <p className="text-sm text-gray-900">{order.user.email}</p>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Phone</p>
                                <p className="text-sm text-gray-900">{order.user.phone || 'N/A'}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex items-center gap-2">
                            <Truck className="h-5 w-5 text-indigo-600" />
                            <h3 className="text-lg font-bold text-gray-900">Shipping Info</h3>
                        </div>
                        <div className="p-6">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Shipping Address</p>
                            <p className="text-sm text-gray-900 leading-relaxed">{order.shipping_address}</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex items-center gap-2">
                            <CreditCard className="h-5 w-5 text-indigo-600" />
                            <h3 className="text-lg font-bold text-gray-900">Payment Info</h3>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Method</p>
                                <p className="text-sm font-bold text-gray-900 uppercase tracking-wider">{order.payment_method}</p>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Status</p>
                                <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${order.payment_status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {order.payment_status}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
