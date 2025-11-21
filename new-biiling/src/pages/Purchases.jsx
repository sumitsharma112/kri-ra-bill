import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../hooks/useStore';
import Button from '../components/ui/Button';
import { Plus, ShoppingBag } from 'lucide-react';

const Purchases = () => {
    const { purchases, products } = useStore();

    const getProductName = (id) => {
        const product = products.find(p => p.id === id);
        return product ? product.name : 'Unknown Product';
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Purchases (Stock In)</h2>
                <Link to="/purchases/new">
                    <Button icon={Plus}>Add Stock</Button>
                </Link>
            </div>

            {purchases.length === 0 ? (
                <div className="card text-center py-12 text-muted">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-800 mb-4">
                        <ShoppingBag size={24} />
                    </div>
                    <p className="mb-4">No purchase history found.</p>
                    <Link to="/purchases/new">
                        <Button variant="outline">Add your first stock entry</Button>
                    </Link>
                </div>
            ) : (
                <div className="bg-slate-800/50 rounded-lg border border-slate-700 overflow-hidden">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-800 text-slate-400 font-medium">
                            <tr>
                                <th className="px-4 py-3">Date</th>
                                <th className="px-4 py-3">Product</th>
                                <th className="px-4 py-3 text-right">Quantity</th>
                                <th className="px-4 py-3 text-right">Cost Price</th>
                                <th className="px-4 py-3">Notes</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700">
                            {[...purchases].reverse().map(purchase => (
                                <tr key={purchase.id} className="hover:bg-slate-700/50 transition-colors">
                                    <td className="px-4 py-3 text-slate-400">
                                        {new Date(purchase.date).toLocaleDateString()}
                                    </td>
                                    <td className="px-4 py-3 font-medium text-white">
                                        {getProductName(purchase.productId)}
                                    </td>
                                    <td className="px-4 py-3 text-right font-mono text-emerald-400">
                                        +{purchase.quantity}
                                    </td>
                                    <td className="px-4 py-3 text-right font-mono text-slate-400">
                                        ${Number(purchase.costPrice).toFixed(2)}
                                    </td>
                                    <td className="px-4 py-3 text-slate-500 truncate max-w-xs">
                                        {purchase.notes}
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

export default Purchases;
