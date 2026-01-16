import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import { Eye, Download } from 'lucide-react';

const orders = [
    { id: '#ORD-7829', customer: 'Aarav Patel', date: 'Oct 24, 2023', amount: '₹4,500', payment: 'UPI', status: 'Completed', items: 3 },
    { id: '#ORD-7828', customer: 'Riya Sharma', date: 'Oct 24, 2023', amount: '₹12,200', payment: 'Credit Card', status: 'Pending', items: 1 },
    { id: '#ORD-7827', customer: 'Vihaan Kumar', date: 'Oct 23, 2023', amount: '₹850', payment: 'COD', status: 'Cancelled', items: 2 },
    { id: '#ORD-7826', customer: 'Myra Singh', date: 'Oct 23, 2023', amount: '₹3,400', payment: 'Debit Card', status: 'Completed', items: 5 },
    { id: '#ORD-7825', customer: 'Kabir Das', date: 'Oct 22, 2023', amount: '₹1,200', payment: 'Wallets', status: 'Completed', items: 1 },
    { id: '#ORD-7824', customer: 'Ananya Gupta', date: 'Oct 22, 2023', amount: '₹6,700', payment: 'UPI', status: 'Processing', items: 4 },
    { id: '#ORD-7823', customer: 'Ishaan Verma', date: 'Oct 21, 2023', amount: '₹2,500', payment: 'Credit Card', status: 'Completed', items: 2 },
    { id: '#ORD-7822', customer: 'Diya Malhotra', date: 'Oct 21, 2023', amount: '₹9,000', payment: 'Net Banking', status: 'Refunded', items: 1 },
];

const Orders = () => {
    return (
        <MainLayout>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Orders</h1>
                    <p className="text-gray-500">Manage and view all customer orders.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                    <Download className="w-4 h-4" />
                    <span>Export CSV</span>
                </button>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Order ID</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Customer</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Date</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Items</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Amount</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Payment</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {orders.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                                    <td className="px-6 py-4 text-gray-600">{order.customer}</td>
                                    <td className="px-6 py-4 text-gray-500 text-sm">{order.date}</td>
                                    <td className="px-6 py-4 text-gray-600">{order.items} items</td>
                                    <td className="px-6 py-4 font-medium text-gray-900">{order.amount}</td>
                                    <td className="px-6 py-4 text-gray-600">{order.payment}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                      ${order.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                order.status === 'Cancelled' || order.status === 'Refunded' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                                                    order.status === 'Processing' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                                        'bg-amber-50 text-amber-700 border-amber-100'}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors">
                                            <Eye className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
                    <p>Showing 1-8 of 124 orders</p>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50" disabled>Previous</button>
                        <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">Next</button>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default Orders;
