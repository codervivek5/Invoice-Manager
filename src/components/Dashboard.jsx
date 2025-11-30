import React from 'react';
import { useInvoice } from '../context/InvoiceContext';
import { DollarSign, FileText, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const { invoices } = useInvoice();

  const totalDues = invoices
    .filter(inv => inv.status !== 'paid')
    .reduce((sum, inv) => sum + Number(inv.total), 0);

  const collected = invoices
    .filter(inv => inv.status === 'paid')
    .reduce((sum, inv) => sum + Number(inv.total), 0);

  const pendingCount = invoices.filter(inv => inv.status === 'pending').length;
  const overdueCount = invoices.filter(inv => inv.status === 'overdue').length;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg">
              <DollarSign size={24} />
            </div>
            <div>
              <h3 className="text-gray-500 text-sm font-medium">Total Dues</h3>
              <p className="text-2xl font-bold text-gray-900">${totalDues.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg">
              <DollarSign size={24} />
            </div>
            <div>
              <h3 className="text-gray-500 text-sm font-medium">Collected</h3>
              <p className="text-2xl font-bold text-gray-900">${collected.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
              <FileText size={24} />
            </div>
            <div>
              <h3 className="text-gray-500 text-sm font-medium">Pending Invoices</h3>
              <p className="text-2xl font-bold text-gray-900">{pendingCount}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Stats</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Overdue Invoices</span>
                <span className="font-bold text-red-600">{overdueCount}</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Total Invoices</span>
                <span className="font-bold text-gray-900">{invoices.length}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
