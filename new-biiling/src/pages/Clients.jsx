import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../hooks/useStore';
import Button from '../components/ui/Button';
import { Plus, Edit, Trash2, Mail, Phone } from 'lucide-react';

const Clients = () => {
    const { clients, deleteClient } = useStore();

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Clients</h2>
                <Link to="/clients/new">
                    <Button icon={Plus}>Add Client</Button>
                </Link>
            </div>

            {clients.length === 0 ? (
                <div className="card text-center py-12 text-muted">
                    <p className="mb-4">No clients found.</p>
                    <Link to="/clients/new">
                        <Button variant="outline">Add your first client</Button>
                    </Link>
                </div>
            ) : (
                <div className="grid gap-4">
                    {clients.map(client => (
                        <div key={client.id} className="card flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h3 className="font-bold text-lg">{client.name}</h3>
                                <div className="flex flex-col md:flex-row gap-2 md:gap-6 text-sm text-muted mt-1">
                                    {client.email && (
                                        <div className="flex items-center gap-2">
                                            <Mail size={14} /> {client.email}
                                        </div>
                                    )}
                                    {client.phone && (
                                        <div className="flex items-center gap-2">
                                            <Phone size={14} /> {client.phone}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Link to={`/clients/${client.id}/edit`}>
                                    <Button variant="ghost" className="p-2">
                                        <Edit size={18} />
                                    </Button>
                                </Link>
                                <Button
                                    variant="ghost"
                                    className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/20"
                                    onClick={() => {
                                        if (window.confirm('Are you sure?')) deleteClient(client.id);
                                    }}
                                >
                                    <Trash2 size={18} />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Clients;
