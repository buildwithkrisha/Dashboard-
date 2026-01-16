import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import { FileText, Download, Calendar } from 'lucide-react';

const reports = [
    { id: 1, name: 'Monthly Sales Report', date: 'Oct 31, 2023', size: '2.4 MB', type: 'PDF' },
    { id: 2, name: 'Inventory Status', date: 'Oct 30, 2023', size: '1.2 MB', type: 'Excel' },
    { id: 3, name: 'Customer Acquisition', date: 'Oct 28, 2023', size: '3.5 MB', type: 'PDF' },
    { id: 4, name: 'Quarterly Revenue', date: 'Sep 30, 2023', size: '5.1 MB', type: 'PDF' },
    { id: 5, name: 'Refunds & Returns', date: 'Oct 25, 2023', size: '890 KB', type: 'Excel' },
];

const Reports = () => {
    return (
        <MainLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Reports</h1>
                <p className="text-gray-500">Generate, view, and download business reports.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Generate block */}
                <div className="bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl p-6 text-white shadow-lg">
                    <h3 className="text-lg font-semibold mb-2">Generate New Report</h3>
                    <p className="text-indigo-100 text-sm mb-6">Select parameters and generate a custom detailed report.</p>
                    <button className="w-full py-2.5 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-opacity-90 transition-colors">
                        Create Report
                    </button>
                </div>

                {reports.map((report) => (
                    <div key={report.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-gray-50 rounded-xl">
                                <FileText className="w-6 h-6 text-indigo-600" />
                            </div>
                            <span className="text-xs font-semibold px-2 py-1 bg-gray-100 text-gray-600 rounded uppercase">{report.type}</span>
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-800 mb-1">{report.name}</h3>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {report.date}</span>
                                <span>{report.size}</span>
                            </div>
                        </div>
                        <button className="mt-4 w-full py-2 flex items-center justify-center gap-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:text-indigo-600 transition-colors">
                            <Download className="w-4 h-4" /> Download
                        </button>
                    </div>
                ))}
            </div>
        </MainLayout>
    );
};

export default Reports;
