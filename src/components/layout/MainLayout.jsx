import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const MainLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            <Sidebar />
            <div className="flex-1 md:ml-64 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 p-6 overflow-y-auto">
                    {children}
                </main>
                <footer className="p-6 border-t border-gray-200 text-center text-sm text-gray-500 bg-white">
                    &copy; {new Date().getFullYear()} E-commerce Dashboard. All rights reserved.
                </footer>
            </div>
        </div>
    );
};

export default MainLayout;
