import React from 'react';
import Card from '../ui/Card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const data = [
    { name: 'UPI', value: 45, color: '#8B5CF6' },      // Violet
    { name: 'Credit Card', value: 25, color: '#3B82F6' }, // Blue
    { name: 'Debit Card', value: 15, color: '#10B981' },  // Emerald
    { name: 'COD', value: 10, color: '#F59E0B' },         // Amber
    { name: 'Wallets', value: 5, color: '#EC4899' },      // Pink
];

const PaymentMethodChart = () => {
    return (
        <Card title="Payment Method Analysis" className="col-span-12 lg:col-span-4">
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={80}
                            paddingAngle={2}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Legend
                            layout="vertical"
                            verticalAlign="middle"
                            align="right"
                            iconType="circle"
                            wrapperStyle={{ fontSize: '12px', color: '#6B7280' }}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};

export default PaymentMethodChart;
