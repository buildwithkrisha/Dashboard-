import React, { useState } from 'react';
import Card from '../ui/Card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Jan', revenue: 4000, sales: 2400 },
    { name: 'Feb', revenue: 3000, sales: 1398 },
    { name: 'Mar', revenue: 2000, sales: 9800 },
    { name: 'Apr', revenue: 2780, sales: 3908 },
    { name: 'May', revenue: 1890, sales: 4800 },
    { name: 'Jun', revenue: 2390, sales: 3800 },
    { name: 'Jul', revenue: 3490, sales: 4300 },
    { name: 'Aug', revenue: 4500, sales: 5100 },
    { name: 'Sep', revenue: 5600, sales: 6200 },
    { name: 'Oct', revenue: 6100, sales: 6800 },
    { name: 'Nov', revenue: 5800, sales: 5200 },
    { name: 'Dec', revenue: 7200, sales: 8100 },
];

const SalesRevenueChart = () => {
    const [filter, setFilter] = useState('Monthly');

    return (
        <Card
            title="Sales & Revenue Analytics"
            action={
                <div className="flex bg-gray-50 rounded-lg p-1 border border-gray-100">
                    {['Weekly', 'Monthly', 'Yearly'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${filter === f ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500 hover:text-gray-800'
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            }
            className="col-span-12 lg:col-span-8"
        >
            <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10B981" stopOpacity={0.1} />
                                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} tickFormatter={(value) => `₹${value}`} />
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Area type="monotone" dataKey="revenue" stroke="#4F46E5" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" name="Revenue" />
                        <Area type="monotone" dataKey="sales" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" name="Sales" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};

export default SalesRevenueChart;
