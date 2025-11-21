import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../hooks/useStore';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import { PlusCircle, Users, FileText, ArrowRight } from 'lucide-react';

const Dashboard = () => {
  const { invoices, clients } = useStore();
  const { user } = useAuth();

  const totalRevenue = invoices.reduce((sum, inv) => sum + Number(inv.total), 0);

  // Get last 5 invoices
  const recentInvoices = [...invoices]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const getClientName = (clientId) => {
    const client = clients.find(c => c.id === clientId);
    return client ? client.name : 'Unknown Client';
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <div className="text-sm text-muted">
          {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-gradient-to-br from-slate-800 to-slate-900 border-blue-500/20">
          <h3 className="text-blue-400 text-sm font-medium mb-2">Total Revenue</h3>
          <p className="text-3xl font-bold text-white">${totalRevenue.toFixed(2)}</p>
        </div>
        <div className="card bg-gradient-to-br from-slate-800 to-slate-900 border-purple-500/20">
          <h3 className="text-purple-400 text-sm font-medium mb-2">Total Invoices</h3>
          <p className="text-3xl font-bold text-white">{invoices.length}</p>
        </div>
        <div className="card bg-gradient-to-br from-slate-800 to-slate-900 border-emerald-500/20">
          <h3 className="text-emerald-400 text-sm font-medium mb-2">Total Clients</h3>
          <p className="text-3xl font-bold text-white">{clients.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold">Recent Invoices</h3>
            <Link to="/invoices" className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          {recentInvoices.length === 0 ? (
            <div className="card py-8 text-center text-muted text-sm">
              No recent activity.
            </div>
          ) : (
            <div className="bg-slate-800/50 rounded-lg border border-slate-700 overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-800 text-slate-400 font-medium">
                  <tr>
                    <th className="px-4 py-3">Client</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3 text-right">Amount</th>
                    <th className="px-4 py-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                  {recentInvoices.map(invoice => (
                    <tr key={invoice.id} className="hover:bg-slate-700/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-white">
                        {getClientName(invoice.clientId)}
                      </td>
                      <td className="px-4 py-3 text-slate-400">
                        {new Date(invoice.date).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-white">
                        ${Number(invoice.total).toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="inline-block px-2 py-0.5 rounded text-xs bg-slate-700 text-slate-300 uppercase">
                          {invoice.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Quick Actions - Only for Admin */}
        {user?.role === 'admin' && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Quick Actions</h3>
            <div className="card space-y-3">
              <Link to="/invoices/new">
                <Button className="w-full justify-start" icon={PlusCircle}>
                  Create New Invoice
                </Button>
              </Link>
              <Link to="/clients/new">
                <Button variant="ghost" className="w-full justify-start bg-slate-800 hover:bg-slate-700" icon={Users}>
                  Add New Client
                </Button>
              </Link>
              <Link to="/products/new">
                <Button variant="ghost" className="w-full justify-start bg-slate-800 hover:bg-slate-700" icon={FileText}>
                  Add Product
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
