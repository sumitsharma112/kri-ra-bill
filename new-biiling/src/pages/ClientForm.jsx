import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../hooks/useStore';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { ArrowLeft, Save } from 'lucide-react';

const ClientForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { clients, addClient, updateClient } = useStore();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        taxId: ''
    });

    useEffect(() => {
        if (id) {
            const client = clients.find(c => c.id === id);
            if (client) setFormData(client);
        }
    }, [id, clients]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (id) {
            updateClient(id, formData);
        } else {
            addClient(formData);
        }
        navigate('/clients');
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
                <Button variant="ghost" onClick={() => navigate('/clients')}>
                    <ArrowLeft />
                </Button>
                <h2 className="text-2xl font-bold">{id ? 'Edit Client' : 'New Client'}</h2>
            </div>

            <form onSubmit={handleSubmit} className="card space-y-6">
                <Input
                    label="Client Name"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="Acme Corp"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                        label="Email"
                        type="email"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        placeholder="contact@acme.com"
                    />
                    <Input
                        label="Phone"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                    />
                </div>

                <Input
                    label="Address"
                    value={formData.address}
                    onChange={e => setFormData({ ...formData, address: e.target.value })}
                    placeholder="123 Business St, City, Country"
                />

                <Input
                    label="Tax ID / VAT Number"
                    value={formData.taxId}
                    onChange={e => setFormData({ ...formData, taxId: e.target.value })}
                    placeholder="US-123456789"
                />

                <div className="flex justify-end gap-4 pt-4">
                    <Button type="button" variant="ghost" onClick={() => navigate('/clients')}>
                        Cancel
                    </Button>
                    <Button type="submit" icon={Save}>
                        Save Client
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default ClientForm;
