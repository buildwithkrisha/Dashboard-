import React from 'react';
import Card from '../ui/Card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const data = [
    { name: 'Completed', value: 540, color: '#10B981' }, // Emerald
    { name: 'Pending', value: 320, color: '#F59E0B' },   // Amber
    { name: 'Cancelled', value: 120, color: '#EF4444' }, // Red
];

const OrdersOverview = () => {
    // Calculate total orders
    const totalOrders = data.reduce((sum, entry) => sum + entry.value, 0);

    return (
        <Card title="Orders Overview" className="col-span-12 lg:col-span-4 flex flex-col">
            <div className="flex-1 h-64 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            itemStyle={{ color: '#374151' }}
                        />
                        <Legend
                            verticalAlign="bottom"
                            height={36}
                            iconType="circle"
                            wrapperStyle={{ fontSize: '12px', color: '#6B7280' }}
                        />
                    </PieChart>
                </ResponsiveContainer>

                {/* Center Text */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none mb-6">
                    <p className="text-2xl font-bold text-gray-800">{totalOrders}</p>
                    <p className="text-xs text-gray-500 font-medium">Total Orders</p>
                </div>
            </div>
        </Card>
    );
};

export default OrdersOverview;
