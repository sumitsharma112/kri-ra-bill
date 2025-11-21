import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const StoreContext = createContext();

const INITIAL_DATA = {
    clients: [],
    products: [],
    invoices: [],
};

export const StoreProvider = ({ children }) => {
    const [data, setData] = useState(() => {
        const saved = localStorage.getItem('billing_app_data');
        return saved ? JSON.parse(saved) : INITIAL_DATA;
    });

    useEffect(() => {
        localStorage.setItem('billing_app_data', JSON.stringify(data));
    }, [data]);

    // Clients
    const addClient = (client) => {
        setData(prev => ({
            ...prev,
            clients: [...prev.clients, { ...client, id: uuidv4(), createdAt: new Date().toISOString() }]
        }));
    };

    const updateClient = (id, updates) => {
        setData(prev => ({
            ...prev,
            clients: prev.clients.map(c => c.id === id ? { ...c, ...updates } : c)
        }));
    };

    const deleteClient = (id) => {
        setData(prev => ({
            ...prev,
            clients: prev.clients.filter(c => c.id !== id)
        }));
    };

    // Products
    const addProduct = (product) => {
        setData(prev => ({
            ...prev,
            products: [...prev.products, { ...product, stock: Number(product.stock) || 0, id: uuidv4(), createdAt: new Date().toISOString() }]
        }));
    };

    const updateProduct = (id, updates) => {
        setData(prev => ({
            ...prev,
            products: prev.products.map(p => p.id === id ? { ...p, ...updates } : p)
        }));
    };

    const deleteProduct = (id) => {
        setData(prev => ({
            ...prev,
            products: prev.products.filter(p => p.id !== id)
        }));
    };

    // Purchases
    const addPurchase = (purchase) => {
        const newPurchase = { ...purchase, id: uuidv4(), createdAt: new Date().toISOString() };

        setData(prev => {
            // Update product stock
            const updatedProducts = prev.products.map(p => {
                if (p.id === purchase.productId) {
                    return { ...p, stock: (Number(p.stock) || 0) + Number(purchase.quantity) };
                }
                return p;
            });

            return {
                ...prev,
                purchases: [...(prev.purchases || []), newPurchase],
                products: updatedProducts
            };
        });
    };

    // Invoices
    const addInvoice = (invoice) => {
        setData(prev => {
            // Deduct stock
            const updatedProducts = prev.products.map(p => {
                const item = invoice.items.find(i => i.productId === p.id);
                if (item) {
                    return { ...p, stock: (Number(p.stock) || 0) - Number(item.quantity) };
                }
                return p;
            });

            // Generate Custom ID (KRI-XX)
            const lastInvoice = prev.invoices
                .filter(inv => inv.id.startsWith('KRI-'))
                .sort((a, b) => {
                    const numA = parseInt(a.id.split('-')[1]);
                    const numB = parseInt(b.id.split('-')[1]);
                    return numB - numA;
                })[0];

            let nextNum = 1;
            if (lastInvoice) {
                const lastNum = parseInt(lastInvoice.id.split('-')[1]);
                if (!isNaN(lastNum)) {
                    nextNum = lastNum + 1;
                }
            }
            const newId = `KRI-${String(nextNum).padStart(2, '0')}`;

            return {
                ...prev,
                products: updatedProducts,
                invoices: [...prev.invoices, { ...invoice, id: newId, createdAt: new Date().toISOString(), status: 'draft' }]
            };
        });
    };

    const updateInvoice = (id, updates) => {
        setData(prev => ({
            ...prev,
            invoices: prev.invoices.map(i => i.id === id ? { ...i, ...updates } : i)
        }));
    };

    const deleteInvoice = (id) => {
        setData(prev => ({
            ...prev,
            invoices: prev.invoices.filter(i => i.id !== id)
        }));
    };

    return (
        <StoreContext.Provider value={{
            clients: data.clients,
            products: data.products,
            invoices: data.invoices,
            purchases: data.purchases || [],
            addClient, updateClient, deleteClient,
            addProduct, updateProduct, deleteProduct,
            addInvoice, updateInvoice, deleteInvoice,
            addPurchase
        }}>
            {children}
        </StoreContext.Provider>
    );
};

export const useStore = () => {
    const context = useContext(StoreContext);
    if (!context) {
        throw new Error('useStore must be used within a StoreProvider');
    }
    return context;
};
