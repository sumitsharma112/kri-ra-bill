import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../hooks/useStore';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const InvoiceForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { clients, products, invoices, addInvoice, updateInvoice } = useStore();

    const [formData, setFormData] = useState({
        clientId: '',
        date: new Date().toISOString().split('T')[0],
        dueDate: '',
        items: [],
        status: 'draft'
    });

    useEffect(() => {
        if (id) {
            const invoice = invoices.find(i => i.id === id);
            if (invoice) setFormData(invoice);
        } else {
            // Add one empty item by default
            setFormData(prev => ({
                ...prev,
                items: [{ id: uuidv4(), description: '', quantity: 1, price: 0 }]
            }));
        }
    }, [id, invoices]);

    const handleAddItem = () => {
        setFormData(prev => ({
            ...prev,
            items: [...prev.items, { id: uuidv4(), description: '', quantity: 1, price: 0 }]
        }));
    };

    const handleRemoveItem = (itemId) => {
        setFormData(prev => ({
            ...prev,
            items: prev.items.filter(item => item.id !== itemId)
        }));
    };

    const handleItemChange = (itemId, field, value) => {
        setFormData(prev => ({
            ...prev,
            items: prev.items.map(item =>
                item.id === itemId ? { ...item, [field]: value } : item
            )
        }));
    };

    const handleProductSelect = (itemId, productId) => {
        const product = products.find(p => p.id === productId);
        if (product) {
            setFormData(prev => ({
                ...prev,
                items: prev.items.map(item =>
                    item.id === itemId ? {
                        ...item,
                        productId: product.id, // Store productId for stock tracking
                        description: product.name,
                        price: product.price,
                        batchNumber: product.batchNumber, // Capture batch number
                        gstRate: 0 // Default GST
                    } : item
                )
            }));
        }
    };

    const getStockError = (item) => {
        if (!item.productId) return null;
        const product = products.find(p => p.id === item.productId);
        if (!product) return null;

        // If editing an existing invoice, we need to account for the quantity already in this invoice
        // But for simplicity, we'll just check against current stock + (original quantity if editing)
        // For now, simple check:
        if (item.quantity > (product.stock || 0)) {
            return `Only ${product.stock || 0} in stock`;
        }
        return null;
    };

    const calculateTotal = () => {
        return formData.items.reduce((sum, item) => {
            const subtotal = item.quantity * item.price;
            const gstAmount = subtotal * ((item.gstRate || 0) / 100);
            return sum + subtotal + gstAmount;
        }, 0);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate stock
        const hasStockErrors = formData.items.some(item => getStockError(item));
        if (hasStockErrors) {
            alert('Please fix stock errors before saving.');
            return;
        }

        const total = calculateTotal();
        const invoiceData = { ...formData, total };

        if (id) {
            updateInvoice(id, invoiceData);
        } else {
            addInvoice(invoiceData);
        }
        navigate('/invoices');
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
                <Button variant="ghost" onClick={() => navigate('/invoices')}>
                    <ArrowLeft />
                </Button>
                <h2 className="text-2xl font-bold">{id ? 'Edit Invoice' : 'New Invoice'}</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Invoice Details */}
                <div className="card grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex flex-col gap-sm">
                        <label className="text-sm font-medium text-slate-300">Client</label>
                        <select
                            className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-blue-500 focus:outline-none"
                            value={formData.clientId}
                            onChange={e => setFormData({ ...formData, clientId: e.target.value })}
                            required
                        >
                            <option value="">Select Client</option>
                            {clients.map(client => (
                                <option key={client.id} value={client.id}>{client.name}</option>
                            ))}
                        </select>
                    </div>

                    <Input
                        label="Date"
                        type="date"
                        value={formData.date}
                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                        required
                    />

                    <Input
                        label="Due Date"
                        type="date"
                        value={formData.dueDate}
                        onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
                    />
                </div>

                {/* Line Items */}
                <div className="card">
                    <h3 className="text-lg font-bold mb-4">Items</h3>
                    <div className="space-y-4">
                        {formData.items.map((item, index) => (
                            <div key={item.id} className="grid grid-cols-12 gap-4 items-end bg-slate-800/50 p-4 rounded-lg relative">
                                <div className="col-span-12 md:col-span-5 space-y-2">
                                    <label className="text-xs text-slate-400">Description</label>
                                    <input
                                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white"
                                        value={item.description}
                                        onChange={e => handleItemChange(item.id, 'description', e.target.value)}
                                        placeholder="Item description"
                                        required
                                    />
                                    {products.length > 0 && (
                                        <select
                                            className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-slate-400 mt-1"
                                            onChange={e => handleProductSelect(item.id, e.target.value)}
                                            value={item.productId || ""}
                                        >
                                            <option value="">Fill from product...</option>
                                            {products.map(p => (
                                                <option key={p.id} value={p.id}>
                                                    {p.name} (Stock: {p.stock || 0}) - ${p.price}
                                                </option>
                                            ))}
                                        </select>
                                    )}
                                </div>

                                <div className="col-span-4 md:col-span-2 space-y-2">
                                    <label className="text-xs text-slate-400">Qty</label>
                                    <input
                                        type="number"
                                        min="1"
                                        className={`w-full bg-slate-900 border rounded px-2 py-1 text-white ${getStockError(item) ? 'border-red-500' : 'border-slate-700'}`}
                                        value={item.quantity}
                                        onChange={e => handleItemChange(item.id, 'quantity', Number(e.target.value))}
                                        required
                                    />
                                    {getStockError(item) && (
                                        <span className="text-xs text-red-400 absolute -bottom-4 left-0 md:static md:block">
                                            {getStockError(item)}
                                        </span>
                                    )}
                                </div>

                                <div className="col-span-4 md:col-span-2 space-y-2">
                                    <label className="text-xs text-slate-400">Price</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white"
                                        value={item.price}
                                        onChange={e => handleItemChange(item.id, 'price', Number(e.target.value))}
                                        required
                                    />
                                </div>

                                <div className="col-span-4 md:col-span-2 space-y-2">
                                    <label className="text-xs text-slate-400">GST %</label>
                                    <input
                                        type="number"
                                        min="0"
                                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white"
                                        value={item.gstRate || 0}
                                        onChange={e => handleItemChange(item.id, 'gstRate', Number(e.target.value))}
                                    />
                                </div>

                                <div className="col-span-3 md:col-span-2 text-right pb-2 font-mono">
                                    ₹{((item.quantity * item.price) * (1 + (item.gstRate || 0) / 100)).toFixed(2)}
                                </div>

                                <div className="col-span-1 pb-1">
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveItem(item.id)}
                                        className="text-red-400 hover:text-red-300 p-1"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-4">
                        <Button type="button" variant="ghost" icon={Plus} onClick={handleAddItem}>
                            Add Item
                        </Button>
                    </div>
                </div>

                {/* Totals */}
                <div className="flex justify-end">
                    <div className="card w-full md:w-1/3 space-y-2">
                        <div className="flex justify-between text-lg font-bold">
                            <span>Total</span>
                            <span>₹{calculateTotal().toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-4">
                    <Button type="button" variant="ghost" onClick={() => navigate('/invoices')}>
                        Cancel
                    </Button>
                    <Button type="submit" icon={Save}>
                        Save Invoice
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default InvoiceForm;
