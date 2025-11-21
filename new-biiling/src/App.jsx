import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './hooks/useStore';
import { AuthProvider } from './context/AuthContext';
import RequireAuth from './components/RequireAuth';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ClientForm from './pages/ClientForm';
import Clients from './pages/Clients';
import Products from './pages/Products';
import ProductForm from './pages/ProductForm';
import Inventory from './pages/Inventory';
import PurchaseForm from './pages/PurchaseForm';
import Invoices from './pages/Invoices';
import InvoiceForm from './pages/InvoiceForm';
import Settings from './pages/Settings';
import Login from './pages/Login';
import UsersPage from './pages/Users';

function App() {
    return (
        <AuthProvider>
            <StoreProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/login" element={<Login />} />

                        <Route element={<RequireAuth />}>
                            <Route path="/" element={<Layout />}>
                                <Route index element={<Dashboard />} />
                                <Route path="clients" element={<Clients />} />
                                <Route path="clients/new" element={<ClientForm />} />
                                <Route path="clients/:id/edit" element={<ClientForm />} />
                                <Route path="products" element={<Products />} />
                                <Route path="products/new" element={<ProductForm />} />
                                <Route path="products/:id/edit" element={<ProductForm />} />
                                <Route path="inventory" element={<Inventory />} />
                                <Route path="purchases/new" element={<PurchaseForm />} />
                                <Route path="invoices" element={<Invoices />} />
                                <Route path="invoices/new" element={<InvoiceForm />} />
                                <Route path="invoices/:id/edit" element={<InvoiceForm />} />
                                <Route path="settings" element={<Settings />} />

                                <Route element={<RequireAuth allowedRoles={['admin']} />}>
                                    <Route path="users" element={<UsersPage />} />
                                </Route>
                            </Route>
                        </Route>
                    </Routes>
                </BrowserRouter>
            </StoreProvider>
        </AuthProvider>
    );
}

export default App;
