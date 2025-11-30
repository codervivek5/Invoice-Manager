import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { useAuth } from './AuthContext';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  onSnapshot, 
  query, 
  serverTimestamp 
} from 'firebase/firestore';

const InvoiceContext = createContext();

export const useInvoice = () => {
  const context = useContext(InvoiceContext);
  if (!context) {
    throw new Error('useInvoice must be used within an InvoiceProvider');
  }
  return context;
};

export const InvoiceProvider = ({ children }) => {
  const { user } = useAuth();
  const [invoices, setInvoices] = useState([]);
  const [clients, setClients] = useState([]);

  // Real-time listener for invoices
  useEffect(() => {
    if (!user) {
      setInvoices([]);
      return;
    }

    const invoicesRef = collection(db, 'users', user.uid, 'invoices');
    const unsubscribe = onSnapshot(query(invoicesRef), (snapshot) => {
      const invoicesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setInvoices(invoicesData);
    }, (error) => {
      console.error('Error fetching invoices:', error);
    });

    return () => unsubscribe();
  }, [user]);

  // Real-time listener for clients
  useEffect(() => {
    if (!user) {
      setClients([]);
      return;
    }

    const clientsRef = collection(db, 'users', user.uid, 'clients');
    const unsubscribe = onSnapshot(query(clientsRef), (snapshot) => {
      const clientsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setClients(clientsData);
    }, (error) => {
      console.error('Error fetching clients:', error);
    });

    return () => unsubscribe();
  }, [user]);

  const addInvoice = async (invoice) => {
    if (!user) return;
    try {
      const invoicesRef = collection(db, 'users', user.uid, 'invoices');
      await addDoc(invoicesRef, {
        ...invoice,
        createdAt: serverTimestamp(),
        status: invoice.status || 'pending'
      });
    } catch (error) {
      console.error('Error adding invoice:', error);
      throw error;
    }
  };

  const updateInvoice = async (id, updatedInvoice) => {
    if (!user) return;
    try {
      const invoiceRef = doc(db, 'users', user.uid, 'invoices', id);
      await updateDoc(invoiceRef, {
        ...updatedInvoice,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error updating invoice:', error);
      throw error;
    }
  };

  const deleteInvoice = async (id) => {
    if (!user) return;
    try {
      const invoiceRef = doc(db, 'users', user.uid, 'invoices', id);
      await deleteDoc(invoiceRef);
    } catch (error) {
      console.error('Error deleting invoice:', error);
      throw error;
    }
  };

  const addClient = async (client) => {
    if (!user) return;
    try {
      const clientsRef = collection(db, 'users', user.uid, 'clients');
      await addDoc(clientsRef, {
        ...client,
        createdAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error adding client:', error);
      throw error;
    }
  };

  const updateClient = async (id, updatedClient) => {
    if (!user) return;
    try {
      const clientRef = doc(db, 'users', user.uid, 'clients', id);
      await updateDoc(clientRef, {
        ...updatedClient,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Error updating client:', error);
      throw error;
    }
  };

  const deleteClient = async (id) => {
    if (!user) return;
    try {
      const clientRef = doc(db, 'users', user.uid, 'clients', id);
      await deleteDoc(clientRef);
    } catch (error) {
      console.error('Error deleting client:', error);
      throw error;
    }
  };

  return (
    <InvoiceContext.Provider value={{ 
      invoices, 
      clients, 
      addInvoice, 
      updateInvoice, 
      deleteInvoice, 
      addClient,
      updateClient,
      deleteClient 
    }}>
      {children}
    </InvoiceContext.Provider>
  );
};
