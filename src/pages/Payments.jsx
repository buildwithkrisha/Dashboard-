import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import { ArrowDownLeft, ArrowUpRight, Download, CreditCard, Smartphone, Banknote } from 'lucide-react';

const transactions = [
    { id: 'TXN-88591', date: 'Oct 24, 2023 at 4:30 PM', amount: '₹4,500', method: 'UPI', status: 'Success', type: 'Credit' },
    { id: 'TXN-88590', date: 'Oct 24, 2023 at 2:15 PM', amount: '₹12,200', method: 'Credit Card', status: 'Success', type: 'Credit' },
    { id: 'TXN-88589', date: 'Oct 23, 2023 at 11:00 AM', amount: '₹850', method: 'Refund', status: 'Debited', type: 'Debit' },
    { id: 'TXN-88588', date: 'Oct 23, 2023 at 10:45 AM', amount: '₹3,400', method: 'Debit Card', status: 'Success', type: 'Credit' },
    { id: 'TXN-88587', date: 'Oct 22, 2023 at 6:20 PM', amount: '₹1,200', method: 'Wallet', status: 'Success', type: 'Credit' },
    { id: 'TXN-88586', date: 'Oct 22, 2023 at 3:10 PM', amount: '₹240', method: 'UPI', status: 'Failed', type: 'Credit' },
];

const Payments = () => {
    const getIcon = (method) => {
        if (method === 'Credit Card' || method === 'Debit Card') return <CreditCard className="w-4 h-4" />
        if (method === 'UPI' || method === 'Wallet') return <Smartphone className="w-4 h-4" />
        return <Banknote className="w-4 h-4" />
    }

    return (
        <MainLayout>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Payments</h1>
                    <p className="text-gray-500">Track all incoming and outgoing transactions.</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-white text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm font-medium">Download Report</button>
                    <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium">Payout Settings</button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <p className="text-sm text-gray-500 mb-1">Total Balance</p>
                    <h3 className="text-3xl font-bold text-gray-800">₹8,52,430</h3>
                    <p className="text-emerald-600 text-sm font-medium mt-2 flex items-center gap-1"><ArrowUpRight className="w-4 h-4" /> +14.5% vs last month</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <p className="text-sm text-gray-500 mb-1">Total Payouts</p>
                    <h3 className="text-3xl font-bold text-gray-800">₹2,40,000</h3>
                    <p className="text-gray-500 text-sm mt-2">Processed this week</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <p className="text-sm text-gray-500 mb-1">Pending Amount</p>
                    <h3 className="text-3xl font-bold text-gray-800">₹45,200</h3>
                    <p className="text-amber-600 text-sm font-medium mt-2">Will originate in 24 hrs</p>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="px-6 py-4 border-b border-gray-100 font-semibold text-gray-800">Recent Transactions</div>
                <div className="divide-y divide-gray-100">
                    {transactions.map((txn) => (
                        <div key={txn.id} className="p-4 sm:px-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${txn.type === 'Credit' ? 'bg-indigo-50 text-indigo-600' : 'bg-orange-50 text-orange-600'}`}>
                                    {txn.type === 'Credit' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">{txn.method === 'Refund' ? 'Refund Processed' : `Payment from ${txn.method}`}</p>
                                    <p className="text-xs text-gray-500">{txn.date}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className={`font-semibold ${txn.type === 'Credit' ? 'text-emerald-600' : 'text-gray-900'}`}>{txn.type === 'Credit' ? '+' : '-'}{txn.amount}</p>
                                <span className={`text-xs px-2 py-0.5 rounded-full ${txn.status === 'Success' ? 'bg-green-100 text-green-700' : txn.status === 'Debited' ? 'bg-gray-100 text-gray-700' : 'bg-red-100 text-red-700'}`}>
                                    {txn.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </MainLayout>
    );
};

export default Payments;
