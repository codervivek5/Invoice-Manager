import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useInvoice } from '../context/InvoiceContext';
import { Plus, MoreVertical, Download, CheckCircle } from 'lucide-react';
import { generateInvoicePDF } from '../utils/pdfGenerator';

const InvoiceList = () => {
  const { invoices, updateInvoice } = useInvoice();
  const [activeActionId, setActiveActionId] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveActionId(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleDownload = (invoice) => {
    generateInvoicePDF(invoice);
    setActiveActionId(null);
  };

  const handleMarkAsPaid = (invoice) => {
    updateInvoice(invoice.id, { status: 'paid' });
    setActiveActionId(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Invoices</h2>
        <Link
          to="/invoices/new"
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700"
        >
          <Plus size={20} />
          Create Invoice
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-visible">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 font-medium text-gray-500">Invoice #</th>
              <th className="px-6 py-4 font-medium text-gray-500">Client</th>
              <th className="px-6 py-4 font-medium text-gray-500">Date</th>
              <th className="px-6 py-4 font-medium text-gray-500">Amount</th>
              <th className="px-6 py-4 font-medium text-gray-500">Status</th>
              <th className="px-6 py-4 font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {invoices.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                  No invoices found. Create your first invoice to get started!
                </td>
              </tr>
            ) : (
              invoices.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-gray-50 transition-colors relative">
                  <td className="px-6 py-4 font-medium text-gray-900">#{invoice.invoiceNumber}</td>
                  <td className="px-6 py-4 text-gray-600">{invoice.clientName}</td>
                  <td className="px-6 py-4 text-gray-600">{new Date(invoice.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">${Number(invoice.total).toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      invoice.status === 'paid' ? 'bg-green-100 text-green-700' :
                      invoice.status === 'overdue' ? 'bg-red-100 text-red-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-400 relative">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveActionId(activeActionId === invoice.id ? null : invoice.id);
                      }}
                      className="hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
                    >
                      <MoreVertical size={20} />
                    </button>
                    
                    {activeActionId === invoice.id && (
                      <div 
                        ref={dropdownRef}
                        className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 z-10 py-1"
                        style={{ top: '100%', right: '1.5rem' }}
                      >
                        <button
                          onClick={() => handleDownload(invoice)}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                        >
                          <Download size={16} />
                          Download PDF
                        </button>
                        {invoice.status !== 'paid' && (
                          <button
                            onClick={() => handleMarkAsPaid(invoice)}
                            className="w-full text-left px-4 py-2 text-sm text-green-600 hover:bg-green-50 flex items-center gap-2"
                          >
                            <CheckCircle size={16} />
                            Mark as Paid
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvoiceList;
