import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import SalesRevenueChart from '../components/dashboard/SalesRevenueChart';
import CustomerAnalytics from '../components/dashboard/CustomerAnalytics';
import PaymentMethodChart from '../components/dashboard/PaymentMethodChart';
import OrdersOverview from '../components/dashboard/OrdersOverview';

const Analytics = () => {
    return (
        <MainLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Analytics</h1>
                <p className="text-gray-500">Deep dive into data and performance metrics.</p>
            </div>

            <div className="grid grid-cols-12 gap-6 pb-6">
                <div className="col-span-12">
                    <SalesRevenueChart />
                </div>
                <div className="col-span-12 lg:col-span-6">
                    <CustomerAnalytics />
                </div>
                <div className="col-span-12 lg:col-span-6">
                    <OrdersOverview />
                </div>
                <div className="col-span-12 lg:col-span-6">
                    <PaymentMethodChart />
                </div>
                {/* Placeholder for Traffic Sources */}
                <div className="col-span-12 lg:col-span-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Traffic Sources</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Direct Search</span>
                            <span className="font-semibold text-gray-900">45%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                            <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Social Media</span>
                            <span className="font-semibold text-gray-900">32%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                            <div className="bg-pink-500 h-2 rounded-full" style={{ width: '32%' }}></div>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Referrals</span>
                            <span className="font-semibold text-gray-900">23%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                            <div className="bg-orange-500 h-2 rounded-full" style={{ width: '23%' }}></div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default Analytics;
