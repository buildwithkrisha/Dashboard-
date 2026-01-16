import React, { useState } from 'react';
import MainLayout from '../components/layout/MainLayout';
import { User, Lock, Bell, Globe, Save, Shield } from 'lucide-react';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('Profile');

    const [notifications, setNotifications] = useState({
        email: true,
        push: false,
        reports: true,
        updates: false
    });

    const toggleNotification = (key) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'Profile':
                return (
                    <div>
                        <h2 className="text-lg font-semibold text-gray-800 mb-6">Profile Information</h2>
                        <div className="space-y-6 max-w-2xl">
                            <div className="flex items-center gap-6">
                                <div className="w-20 h-20 rounded-full bg-indigo-100 border-2 border-white shadow-sm overflow-hidden flex items-center justify-center">
                                    <span className="text-2xl font-bold text-indigo-600">KB</span>
                                </div>
                                <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">Change Photo</button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
                                    <input type="text" defaultValue="Krisha" className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
                                    <input type="text" defaultValue="Bhatt" className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                                <input type="email" defaultValue="krisha.bhatt@example.com" className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Bio</label>
                                <textarea rows="4" className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400" defaultValue="Senior Admin at ShopAdmin. Managing daily operations and analytics."></textarea>
                            </div>

                            <div className="pt-4 flex justify-end">
                                <button className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 shadow-sm shadow-indigo-200 transition-all">
                                    <Save className="w-4 h-4" /> Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                );
            case 'Security':
                return (
                    <div>
                        <h2 className="text-lg font-semibold text-gray-800 mb-6">Security Settings</h2>
                        <div className="max-w-2xl space-y-6">
                            <div className="p-4 border border-gray-100 rounded-xl bg-gray-50">
                                <h3 className="text-sm font-medium text-gray-900 mb-1">Change Password</h3>
                                <p className="text-xs text-gray-500 mb-4">Update your password to keep your account secure.</p>
                                <div className="space-y-4">
                                    <input type="password" placeholder="Current Password" className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                                    <input type="password" placeholder="New Password" className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                                    <input type="password" placeholder="Confirm New Password" className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100" />
                                </div>
                                <div className="mt-4 text-right">
                                    <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50">Update Password</button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-4 border border-gray-100 rounded-xl">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                                        <Shield className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-medium text-gray-900">Two-Factor Authentication</h3>
                                        <p className="text-xs text-gray-500">Add an extra layer of security to your account.</p>
                                    </div>
                                </div>
                                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200">
                                    <span className="translate-x-1 inline-block h-4 w-4 transform rounded-full bg-white transition" />
                                </button>
                            </div>
                        </div>
                    </div>
                );
            case 'Notifications':
                return (
                    <div>
                        <h2 className="text-lg font-semibold text-gray-800 mb-6">Notification Preferences</h2>
                        <div className="max-w-2xl space-y-4">
                            {[
                                { id: 'email', label: 'Email Notifications' },
                                { id: 'push', label: 'Push Notifications' },
                                { id: 'reports', label: 'Weekly Reports' },
                                { id: 'updates', label: 'Product Updates' }
                            ].map((item) => (
                                <div key={item.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                                    <span className="text-sm font-medium text-gray-700">{item.label}</span>
                                    <button
                                        onClick={() => toggleNotification(item.id)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${notifications[item.id] ? 'bg-indigo-600' : 'bg-gray-200'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition duration-200 ${notifications[item.id] ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'Language & Region':
                return (
                    <div>
                        <h2 className="text-lg font-semibold text-gray-800 mb-6">Language & Region</h2>
                        <div className="max-w-2xl space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Language</label>
                                <select className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100">
                                    <option>English (United States)</option>
                                    <option>Hindi</option>
                                    <option>Spanish</option>
                                    <option>French</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">Timezone</label>
                                <select className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100">
                                    <option>(GMT+05:30) Chennai, Kolkata, Mumbai, New Delhi</option>
                                    <option>(GMT+00:00) UTC</option>
                                    <option>(GMT-05:00) Eastern Time (US & Canada)</option>
                                </select>
                            </div>
                        </div>
                    </div>
                )
            default:
                return null;
        }
    };

    return (
        <MainLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
                <p className="text-gray-500">Manage your account and application preferences.</p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden min-h-[600px] flex flex-col md:flex-row">
                {/* Settings Sidebar */}
                <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-gray-100 bg-gray-50/50 p-4 space-y-1">
                    {[
                        { name: 'Profile', icon: User },
                        { name: 'Security', icon: Lock },
                        { name: 'Notifications', icon: Bell },
                        { name: 'Language & Region', icon: Globe },
                    ].map((item) => (
                        <button
                            key={item.name}
                            onClick={() => setActiveTab(item.name)}
                            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors
                                ${activeTab === item.name
                                    ? 'bg-indigo-50 text-indigo-700'
                                    : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            <item.icon className="w-4 h-4" /> {item.name}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="flex-1 p-6 md:p-10">
                    {renderContent()}
                </div>
            </div>
        </MainLayout>
    );
};

export default Settings;
