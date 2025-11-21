import React from 'react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, FileText, Settings, PlusCircle, Package, LogOut, Shield, ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import clsx from 'clsx';

const NavItem = ({ to, icon: Icon, label }) => {
    const location = useLocation();
    const isActive = location.pathname === to;

    return (
        <Link
            to={to}
            className={clsx(
                'flex items-center gap-md px-4 py-3 rounded-lg transition-all duration-200 group',
                isActive
                    ? 'bg-blue-600/10 text-blue-500'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            )}
        >
            <Icon size={20} className={clsx(isActive ? 'text-blue-500' : 'text-slate-500 group-hover:text-slate-300')} />
            <span className="font-medium">{label}</span>
        </Link>
    );
};

const Layout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex min-h-screen bg-[var(--color-bg)] text-[var(--color-text-main)]">
            {/* Sidebar */}
            <aside className="w-64 border-r border-[var(--color-border)] bg-[var(--color-surface)] flex flex-col sticky top-0 h-screen">
                <div className="p-6 border-b border-[var(--color-border)]">
                    <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                        Krira Billing
                    </h1>
                    <p className="text-xs text-slate-500 mt-1">Logged in as {user?.username}</p>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />
                    <NavItem to="/clients" icon={Users} label="Clients" />
                    <NavItem to="/products" icon={Package} label="Products" />
                    <NavItem to="/inventory" icon={ShoppingBag} label="Inventory" />
                    <NavItem to="/invoices" icon={FileText} label="Invoices" />
                    {user?.role === 'admin' && (
                        <NavItem to="/users" icon={Shield} label="Users" />
                    )}
                    <NavItem to="/settings" icon={Settings} label="Settings" />
                </nav>

                <div className="p-4 border-t border-[var(--color-border)] space-y-4">
                    {user?.role === 'admin' && (
                        <Link to="/invoices/new" className="btn btn-primary w-full justify-center">
                            <PlusCircle size={18} />
                            <span>New Invoice</span>
                        </Link>
                    )}
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-md px-4 py-2 w-full text-slate-400 hover:text-red-400 transition-colors"
                    >
                        <LogOut size={20} />
                        <span className="font-medium">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <div className="container py-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
