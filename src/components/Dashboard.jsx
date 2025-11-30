import React from 'react';
import { useInvoice } from '../context/InvoiceContext';
import { DollarSign, FileText, AlertCircle, TrendingUp } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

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

  // Chart data for status distribution (Pie Chart)
  const statusData = [
    { name: 'Paid', value: invoices.filter(inv => inv.status === 'paid').length },
    { name: 'Pending', value: invoices.filter(inv => inv.status === 'pending').length },
    { name: 'Overdue', value: invoices.filter(inv => inv.status === 'overdue').length },
  ];

  // Chart data for revenue trend (Bar Chart)
  const statusRevenueData = [
    { name: 'Paid', amount: invoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + Number(inv.total), 0) },
    { name: 'Pending', amount: invoices.filter(inv => inv.status === 'pending').reduce((sum, inv) => sum + Number(inv.total), 0) },
    { name: 'Overdue', amount: invoices.filter(inv => inv.status === 'overdue').reduce((sum, inv) => sum + Number(inv.total), 0) },
  ];

  // Chart data for top clients (Bar Chart)
  const clientRevenueMap = {};
  invoices.forEach(inv => {
    if (inv.clientName) {
      clientRevenueMap[inv.clientName] = (clientRevenueMap[inv.clientName] || 0) + Number(inv.total);
    }
  });
  
  const topClientsData = Object.entries(clientRevenueMap)
    .map(([name, amount]) => ({ name, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  const COLORS = ['#4f46e5', '#10b981', '#f59e0b'];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
      
      {/* KPI Cards */}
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

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue by Status - Bar Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Revenue by Status</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={statusRevenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                formatter={(value) => `$${value.toFixed(2)}`}
              />
              <Bar dataKey="amount" fill="#4f46e5" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Invoice Status Distribution - Pie Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Invoice Status Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value} invoices`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Clients Chart */}
      {topClientsData.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Top 5 Clients by Revenue</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topClientsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                formatter={(value) => `$${value.toFixed(2)}`}
              />
              <Bar dataKey="amount" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Quick Stats */}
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
