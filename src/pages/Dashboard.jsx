import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import KPIStats from '../components/dashboard/KPIStats';
import SalesRevenueChart from '../components/dashboard/SalesRevenueChart';
import OrdersOverview from '../components/dashboard/OrdersOverview';
import TopSellingProducts from '../components/dashboard/TopSellingProducts';
import CustomerAnalytics from '../components/dashboard/CustomerAnalytics';
import PaymentMethodChart from '../components/dashboard/PaymentMethodChart';
import RecentOrdersTable from '../components/dashboard/RecentOrdersTable';
import { motion } from 'framer-motion';

const Dashboard = () => {

    return (
        <MainLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
                <p className="text-gray-500">Welcome back, here's what's happening today.</p>
            </div>

            <KPIStats />

            <div className="grid grid-cols-12 gap-6 mb-6">
                <SalesRevenueChart />
                <OrdersOverview />
            </div>

            <div className="grid grid-cols-12 gap-6 mb-6">
                <TopSellingProducts />
                <CustomerAnalytics />
            </div>

            <div className="grid grid-cols-12 gap-6">
                <RecentOrdersTable />
                <PaymentMethodChart />
            </div>
        </MainLayout>
    );
};

export default Dashboard;
