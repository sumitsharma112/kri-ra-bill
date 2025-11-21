import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../hooks/useStore';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { ArrowLeft, Save } from 'lucide-react';

const PurchaseForm = () => {
    const navigate = useNavigate();
    const { products, addPurchase } = useStore();

    const [formData, setFormData] = useState({
        productId: '',
        quantity: '',
        costPrice: '',
        date: new Date().toISOString().split('T')[0],
        notes: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        addPurchase(formData);
        navigate('/inventory');
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
                <Button variant="ghost" onClick={() => navigate('/inventory')}>
                    <ArrowLeft size={20} />
                </Button>
                <h2 className="text-2xl font-bold">Add Stock</h2>
            </div>

            <form onSubmit={handleSubmit} className="card space-y-6">
                <div className="grid gap-6">
                    <div className="flex flex-col gap-sm">
                        <label className="text-sm font-medium text-slate-300">Product</label>
                        <select
                            className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-blue-500 focus:outline-none"
                            value={formData.productId}
                            onChange={e => setFormData({ ...formData, productId: e.target.value })}
                            required
                        >
                            <option value="">Select Product</option>
                            {products.map(p => (
                                <option key={p.id} value={p.id}>
                                    {p.name} (Current Stock: {p.stock || 0})
                                </option>
                            ))}
                        </select>
                    </div>

                    <Input
                        label="Quantity"
                        type="number"
                        min="1"
                        value={formData.quantity}
                        onChange={e => setFormData({ ...formData, quantity: e.target.value })}
                        required
                    />

                    <Input
                        label="Batch Number"
                        value={formData.batchNumber || ''}
                        onChange={e => setFormData({ ...formData, batchNumber: e.target.value })}
                        placeholder="e.g., BATCH-001"
                    />

                    <Input
                        label="Cost Price (Per Unit)"
                        type="number"
                        min="0"
                        step="0.01"
                        value={formData.costPrice}
                        onChange={e => setFormData({ ...formData, costPrice: e.target.value })}
                    />

                    <Input
                        label="Date"
                        type="date"
                        value={formData.date}
                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                        required
                    />

                    <div className="flex flex-col gap-sm">
                        <label className="text-sm font-medium text-slate-300">Notes</label>
                        <textarea
                            className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-blue-500 focus:outline-none min-h-[100px]"
                            value={formData.notes}
                            onChange={e => setFormData({ ...formData, notes: e.target.value })}
                        />
                    </div>
                </div>

                <div className="flex justify-end gap-4 pt-4 border-t border-slate-700">
                    <Button type="button" variant="ghost" onClick={() => navigate('/inventory')}>
                        Cancel
                    </Button>
                    <Button type="submit" icon={Save}>
                        Add Stock
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default PurchaseForm;
