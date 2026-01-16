import React from 'react';
import Card from '../ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
    { name: 'Mon', new: 400, returning: 240 },
    { name: 'Tue', new: 300, returning: 139 },
    { name: 'Wed', new: 200, returning: 980 },
    { name: 'Thu', new: 278, returning: 390 },
    { name: 'Fri', new: 189, returning: 480 },
    { name: 'Sat', new: 239, returning: 380 },
    { name: 'Sun', new: 349, returning: 430 },
];

const CustomerAnalytics = () => {
    return (
        <Card title="Customer Analytics" className="col-span-12 lg:col-span-4">
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} barGap={4}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} dy={10} />
                        <Tooltip
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} />
                        <Bar dataKey="new" name="New Customers" fill="#6366F1" radius={[4, 4, 0, 0]} barSize={12} />
                        <Bar dataKey="returning" name="Returning" fill="#F43F5E" radius={[4, 4, 0, 0]} barSize={12} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-500">Top Location</span>
                    <span className="font-semibold text-gray-800">Mumbai, India</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div className="bg-indigo-600 h-1.5 rounded-full" style={{ width: '75%' }}></div>
                </div>
            </div>
        </Card>
    );
};

export default CustomerAnalytics;
