import React from 'react';
import Card from '../ui/Card';
import { IndianRupee, ShoppingBag, Users, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const stats = [
    {
        title: 'Total Revenue',
        value: '₹84,25,930',
        change: '+12.5%',
        isPositive: true,
        icon: IndianRupee,
        color: 'bg-emerald-100 text-emerald-600',
    },
    {
        title: 'Total Sales',
        value: '1,245',
        change: '+8.2%',
        isPositive: true,
        icon: TrendingUp,
        color: 'bg-blue-100 text-blue-600',
    },
    {
        title: 'Total Orders',
        value: '5,678',
        change: '-2.4%',
        isPositive: false,
        icon: ShoppingBag,
        color: 'bg-violet-100 text-violet-600',
    },
    {
        title: 'Total Customers',
        value: '892',
        change: '+5.6%',
        isPositive: true,
        icon: Users,
        color: 'bg-orange-100 text-orange-600',
    },
];

const KPIStats = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
                <Card key={index} className="!p-0 overflow-hidden">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500 mb-1">{stat.title}</p>
                            <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
                            <div className={`flex items-center gap-1 mt-2 text-sm font-medium ${stat.isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
                                {stat.isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                                <span>{stat.change}</span>
                                <span className="text-gray-400 font-normal ml-1">vs last month</span>
                            </div>
                        </div>
                        <div className={`p-3 rounded-xl ${stat.color}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    );
};

export default KPIStats;
