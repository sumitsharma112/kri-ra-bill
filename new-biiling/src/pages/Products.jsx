import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../hooks/useStore';
import Button from '../components/ui/Button';
import { Plus, Edit, Trash2, Tag } from 'lucide-react';

const Products = () => {
    const { products, deleteProduct } = useStore();

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Products & Services</h2>
                <Link to="/products/new">
                    <Button icon={Plus}>Add Product</Button>
                </Link>
            </div>

            {products.length === 0 ? (
                <div className="card text-center py-12 text-muted">
                    <p className="mb-4">No products found.</p>
                    <Link to="/products/new">
                        <Button variant="outline">Add your first product</Button>
                    </Link>
                </div>
            ) : (
                <div className="bg-slate-800/50 rounded-lg border border-slate-700 overflow-hidden">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-800 text-slate-400 font-medium">
                            <tr>
                                <th className="px-4 py-3">Name</th>
                                <th className="px-4 py-3">Description</th>
                                <th className="px-4 py-3 text-right">Price</th>
                                <th className="px-4 py-3 text-right">Stock</th>
                                <th className="px-4 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700">
                            {products.map(product => (
                                <tr key={product.id} className="hover:bg-slate-700/50 transition-colors">
                                    <td className="px-4 py-3 font-medium text-white">{product.name}</td>
                                    <td className="px-4 py-3 text-slate-400">
                                        <div className="flex items-center gap-2">
                                            <Tag size={14} />
                                            <span>{product.description || 'No description'}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-right font-mono text-white">
                                        ${Number(product.price).toFixed(2)}
                                    </td>
                                    <td className={`px-4 py-3 text-right font-mono ${Number(product.stock) > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {product.stock || 0}
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <div className="flex justify-end gap-2">
                                            <Link to={`/products/${product.id}/edit`}>
                                                <Button variant="ghost" className="p-2">
                                                    <Edit size={18} />
                                                </Button>
                                            </Link>
                                            <Button
                                                variant="ghost"
                                                className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/20"
                                                onClick={() => {
                                                    if (window.confirm('Are you sure?')) deleteProduct(product.id);
                                                }}
                                            >
                                                <Trash2 size={18} />
                                            </Button>
                                        </div>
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

export default Products;
