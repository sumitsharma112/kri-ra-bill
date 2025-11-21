import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../hooks/useStore';
import Button from '../components/ui/Button';
import { Plus, ArrowUpRight, ArrowDownLeft, Filter } from 'lucide-react';

const Inventory = () => {
    const { purchases, invoices, products } = useStore();
    const [filter, setFilter] = useState('all'); // all, in, out

    const getProductName = (id) => {
        const product = products.find(p => p.id === id);
        return product ? product.name : 'Unknown Product';
    };

    const transactions = useMemo(() => {
        let allTransactions = [];

        // Process Purchases (Stock In)
        purchases.forEach(p => {
            allTransactions.push({
                id: p.id,
                date: p.date || p.createdAt,
                type: 'in',
                productId: p.productId,
                productName: getProductName(p.productId),
                quantity: Number(p.quantity),
                batchNumber: p.batchNumber,
                reference: 'Purchase',
                details: p.notes
            });
        });

        // Process Invoices (Stock Out)
        invoices.forEach(inv => {
            inv.items.forEach(item => {
                if (item.productId) {
                    allTransactions.push({
                        id: `${inv.id}-${item.id}`,
                        date: inv.date || inv.createdAt,
                        type: 'out',
                        productId: item.productId,
                        productName: getProductName(item.productId) || item.description,
                        quantity: Number(item.quantity),
                        batchNumber: null, // Invoices might not track specific batch out yet, unless we add it to invoice items
                        reference: `Invoice #${inv.id.slice(0, 8)}`,
                        details: `Sold to client`
                    });
                }
            });
        });

        // Sort by date descending
        return allTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));
    }, [purchases, invoices, products]);

    const filteredTransactions = transactions.filter(t => {
        if (filter === 'all') return true;
        return t.type === filter;
    });

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Inventory History</h2>
                <div className="flex gap-2">
                    <Link to="/purchases/new">
                        <Button icon={Plus}>Add Stock</Button>
                    </Link>
                </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2 mb-6">
                <button
                    onClick={() => setFilter('all')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                >
                    All
                </button>
                <button
                    onClick={() => setFilter('in')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'in' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                >
                    Stock In
                </button>
                <button
                    onClick={() => setFilter('out')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'out' ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                >
                    Stock Out
                </button>
            </div>

            {filteredTransactions.length === 0 ? (
                <div className="card text-center py-12 text-muted">
                    <p>No inventory transactions found.</p>
                </div>
            ) : (
                <div className="bg-slate-800/50 rounded-lg border border-slate-700 overflow-hidden">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-800 text-slate-400 font-medium">
                            <tr>
                                <th className="px-4 py-3">Date</th>
                                <th className="px-4 py-3">Type</th>
                                <th className="px-4 py-3">Product</th>
                                <th className="px-4 py-3">Batch No</th>
                                <th className="px-4 py-3 text-right">Quantity</th>
                                <th className="px-4 py-3">Reference</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700">
                            {filteredTransactions.map(t => (
                                <tr key={t.id} className="hover:bg-slate-700/50 transition-colors">
                                    <td className="px-4 py-3 text-slate-400">
                                        {new Date(t.date).toLocaleDateString()}
                                    </td>
                                    <td className="px-4 py-3">
                                        {t.type === 'in' ? (
                                            <span className="inline-flex items-center gap-1 text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded text-xs font-medium">
                                                <ArrowDownLeft size={12} /> Stock In
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 text-red-400 bg-red-400/10 px-2 py-1 rounded text-xs font-medium">
                                                <ArrowUpRight size={12} /> Stock Out
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-4 py-3 font-medium text-white">
                                        {t.productName}
                                    </td>
                                    <td className="px-4 py-3 font-mono text-slate-400 text-xs">
                                        {t.batchNumber || '-'}
                                    </td>
                                    <td className={`px-4 py-3 text-right font-mono font-bold ${t.type === 'in' ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {t.type === 'in' ? '+' : '-'}{t.quantity}
                                    </td>
                                    <td className="px-4 py-3 text-slate-400">
                                        {t.reference}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Inventory;
