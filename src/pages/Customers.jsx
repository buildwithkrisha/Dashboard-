import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import { Mail, Phone, MapPin, MoreHorizontal } from 'lucide-react';

const customers = [
    { id: 1, name: 'Aarav Patel', email: 'aarav.p@example.com', phone: '+91 98765 43210', location: 'Mumbai, MH', orders: 12, spent: '₹45,000', status: 'Active' },
    { id: 2, name: 'Riya Sharma', email: 'riya.sharma@example.com', phone: '+91 98765 43211', location: 'Delhi, DL', orders: 5, spent: '₹12,500', status: 'Active' },
    { id: 3, name: 'Vihaan Kumar', email: 'vihaan.k@example.com', phone: '+91 98765 43212', location: 'Bangalore, KA', orders: 2, spent: '₹3,200', status: 'Inactive' },
    { id: 4, name: 'Myra Singh', email: 'myra.s@example.com', phone: '+91 98765 43213', location: 'Pune, MH', orders: 8, spent: '₹28,900', status: 'Active' },
    { id: 5, name: 'Kabir Das', email: 'kabir.d@example.com', phone: '+91 98765 43214', location: 'Kolkata, WB', orders: 15, spent: '₹62,000', status: 'Active' },
    { id: 6, name: 'Ananya Gupta', email: 'ananya.g@example.com', phone: '+91 98765 43215', location: 'Chennai, TN', orders: 1, spent: '₹1,500', status: 'New' },
];

const Customers = () => {
    return (
        <MainLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Customers</h1>
                <p className="text-gray-500">View and manage detailed customer profiles.</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-100">
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600">Customer</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600">Contact Info</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600">Location</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600">Orders</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600">Total Spent</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {customers.map((customer) => (
                            <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm">
                                            {customer.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">{customer.name}</p>
                                            <p className="text-xs text-gray-500">ID: #{customer.id + 1000}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    <div className="flex flex-col gap-1">
                                        <div className="flex items-center gap-2">
                                            <Mail className="w-3.5 h-3.5 text-gray-400" /> {customer.email}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Phone className="w-3.5 h-3.5 text-gray-400" /> {customer.phone}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    <div className="flex items-center gap-1.5">
                                        <MapPin className="w-4 h-4 text-gray-400" /> {customer.location}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-gray-900 font-medium">{customer.orders}</td>
                                <td className="px-6 py-4 font-semibold text-gray-900">{customer.spent}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border
                    ${customer.status === 'Active' ? 'bg-green-50 text-green-700 border-green-100' :
                                            customer.status === 'Inactive' ? 'bg-gray-50 text-gray-600 border-gray-100' : 'bg-blue-50 text-blue-700 border-blue-100'}`}>
                                        {customer.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-gray-400 hover:text-gray-600">
                                        <MoreHorizontal className="w-5 h-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </MainLayout>
    );
};

export default Customers;
