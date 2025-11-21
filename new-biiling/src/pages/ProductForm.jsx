import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../hooks/useStore';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { ArrowLeft, Save } from 'lucide-react';

const ProductForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { products, addProduct, updateProduct } = useStore();

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
    });

    useEffect(() => {
        if (id) {
            const product = products.find(p => p.id === id);
            if (product) setFormData(product);
        }
    }, [id, products]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (id) {
            updateProduct(id, formData);
        } else {
            addProduct(formData);
        }
        navigate('/products');
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
                <Button variant="ghost" onClick={() => navigate('/products')}>
                    <ArrowLeft />
                </Button>
                <h2 className="text-2xl font-bold">{id ? 'Edit Product' : 'New Product'}</h2>
            </div>

            <form onSubmit={handleSubmit} className="card space-y-6">
                <Input
                    label="Product / Service Name"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="Web Development"
                />

                <Input
                    label="Description"
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    placeholder="krira pharma products"
                />

                <Input
                    label="Batch Number (Optional)"
                    value={formData.batchNumber || ''}
                    onChange={e => setFormData({ ...formData, batchNumber: e.target.value })}
                    placeholder="e.g., BATCH-001"
                />

                <Input
                    label="Price / Rate"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                    required
                    placeholder="0.00"
                />

                <div className="flex justify-end gap-4 pt-4">
                    <Button type="button" variant="ghost" onClick={() => navigate('/products')}>
                        Cancel
                    </Button>
                    <Button type="submit" icon={Save}>
                        Save Product
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default ProductForm;
