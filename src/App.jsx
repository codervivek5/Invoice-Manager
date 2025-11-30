import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ClientManager from './components/ClientManager';
import InvoiceList from './components/InvoiceList';
import InvoiceForm from './components/InvoiceForm';
import { InvoiceProvider } from './context/InvoiceContext';

function App() {
  return (
    <InvoiceProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="invoices" element={<InvoiceList />} />
            <Route path="invoices/new" element={<InvoiceForm />} />
            <Route path="clients" element={<ClientManager />} />
          </Route>
        </Routes>
      </Router>
    </InvoiceProvider>
  );
}

export default App;
