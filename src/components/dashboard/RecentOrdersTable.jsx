import React, { useState } from 'react';
import Card from '../ui/Card';
import { MoreHorizontal } from 'lucide-react';

const orders = [
    { id: '#ORD-7829', customer: 'Aarav Patel', date: 'Oct 24, 2023', amount: '₹4,500', payment: 'UPI', status: 'Completed' },
    { id: '#ORD-7828', customer: 'Riya Sharma', date: 'Oct 24, 2023', amount: '₹12,200', payment: 'Credit Card', status: 'Pending' },
    { id: '#ORD-7827', customer: 'Vihaan Kumar', date: 'Oct 23, 2023', amount: '₹850', payment: 'COD', status: 'Cancelled' },
    { id: '#ORD-7826', customer: 'Myra Singh', date: 'Oct 23, 2023', amount: '₹3,400', payment: 'Debit Card', status: 'Completed' },
    { id: '#ORD-7825', customer: 'Kabir Das', date: 'Oct 22, 2023', amount: '₹1,200', payment: 'Wallets', status: 'Completed' },
    { id: '#ORD-7824', customer: 'Ananya Gupta', date: 'Oct 22, 2023', amount: '₹6,700', payment: 'UPI', status: 'Pending' },
];

const RecentOrdersTable = () => {
    const [statusFilter, setStatusFilter] = useState('All');

    const filteredOrders = statusFilter === 'All'
        ? orders
        : orders.filter(order => order.status === statusFilter);

    return (
        <Card
            title="Recent Orders"
            action={
                <select
                    className="bg-gray-50 border border-gray-200 text-gray-600 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2 outline-none"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="All">All Status</option>
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                    <option value="Cancelled">Cancelled</option>
                </select>
            }
            className="col-span-12 lg:col-span-8 overflow-x-auto"
        >
            <div className="min-w-full inline-block align-middle">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {filteredOrders.map((order) => (
                            <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{order.customer}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.date}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.amount}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.payment}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                    ${order.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                            order.status === 'Cancelled' ? 'bg-rose-50 text-rose-700 border-rose-100' : 'bg-amber-50 text-amber-700 border-amber-100'}`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button className="text-gray-400 hover:text-gray-600">
                                        <MoreHorizontal className="w-5 h-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default RecentOrdersTable;
