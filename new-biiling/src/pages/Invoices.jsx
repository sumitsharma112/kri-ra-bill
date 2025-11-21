import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../hooks/useStore';
import Button from '../components/ui/Button';
import { generateInvoicePDF } from '../utils/pdfGenerator';
import { Plus, Edit, Trash2, FileText, Download } from 'lucide-react';

const Invoices = () => {
    const { invoices, clients, deleteInvoice } = useStore();

    const getClientName = (clientId) => {
        const client = clients.find(c => c.id === clientId);
        return client ? client.name : 'Unknown Client';
    };

    const handleDownload = (invoice) => {
        const client = clients.find(c => c.id === invoice.clientId) || { name: 'Unknown' };
        generateInvoicePDF(invoice, client);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Invoices</h2>
                <Link to="/invoices/new">
                    <Button icon={Plus}>Create Invoice</Button>
                </Link>
            </div>

            {invoices.length === 0 ? (
                <div className="card text-center py-12 text-muted">
                    <p className="mb-4">No invoices found.</p>
                    <Link to="/invoices/new">
                        <Button variant="outline">Create your first invoice</Button>
                    </Link>
                </div>
            ) : (
                <div className="grid gap-4">
                    {invoices.map(invoice => (
                        <div key={invoice.id} className="card flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <div className="flex items-center gap-2">
                                    <h3 className="font-bold text-lg">{getClientName(invoice.clientId)}</h3>
                                    <span className="text-xs bg-slate-700 px-2 py-0.5 rounded text-slate-300 uppercase">
                                        {invoice.status}
                                    </span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-muted mt-1">
                                    <span>#{invoice.id.slice(0, 8)}</span>
                                    <span>{new Date(invoice.date).toLocaleDateString()}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className="text-lg font-bold text-white">
                                    ${Number(invoice.total).toFixed(2)}
                                </span>
                                <div className="flex gap-2">
                                    <Button
                                        variant="ghost"
                                        className="p-2"
                                        title="Download PDF"
                                        onClick={() => handleDownload(invoice)}
                                    >
                                        <Download size={18} />
                                    </Button>
                                    <Link to={`/invoices/${invoice.id}/edit`}>
                                        <Button variant="ghost" className="p-2">
                                            <Edit size={18} />
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="ghost"
                                        className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/20"
                                        onClick={() => {
                                            if (window.confirm('Are you sure?')) deleteInvoice(invoice.id);
                                        }}
                                    >
                                        <Trash2 size={18} />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Invoices;
