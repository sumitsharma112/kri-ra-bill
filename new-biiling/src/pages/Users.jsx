import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { Plus, Trash2, Shield, User } from 'lucide-react';

const Users = () => {
    const { users, addUser, deleteUser, user: currentUser } = useAuth();
    const [isAdding, setIsAdding] = useState(false);
    const [newUser, setNewUser] = useState({ username: '', password: '', role: 'viewer', name: '' });

    const handleAddUser = (e) => {
        e.preventDefault();
        addUser(newUser);
        setIsAdding(false);
        setNewUser({ username: '', password: '', role: 'viewer', name: '' });
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">User Management</h2>
                <Button icon={Plus} onClick={() => setIsAdding(!isAdding)}>
                    {isAdding ? 'Cancel' : 'Add User'}
                </Button>
            </div>

            {isAdding && (
                <form onSubmit={handleAddUser} className="card mb-6 space-y-4 border-blue-500/50">
                    <h3 className="font-bold text-lg">New User</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Full Name"
                            value={newUser.name}
                            onChange={e => setNewUser({ ...newUser, name: e.target.value })}
                            required
                        />
                        <Input
                            label="Username"
                            value={newUser.username}
                            onChange={e => setNewUser({ ...newUser, username: e.target.value })}
                            required
                        />
                        <Input
                            label="Password"
                            type="password"
                            value={newUser.password}
                            onChange={e => setNewUser({ ...newUser, password: e.target.value })}
                            required
                        />
                        <div className="flex flex-col gap-sm">
                            <label className="text-sm font-medium text-slate-300">Role</label>
                            <select
                                className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-blue-500 focus:outline-none"
                                value={newUser.role}
                                onChange={e => setNewUser({ ...newUser, role: e.target.value })}
                            >
                                <option value="viewer">Viewer (Read Only)</option>
                                <option value="admin">Admin (Full Access)</option>
                            </select>
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <Button type="submit">Save User</Button>
                    </div>
                </form>
            )}

            <div className="grid gap-4">
                {users.map(u => (
                    <div key={u.id} className="card flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <div className={`p-2 rounded-full ${u.role === 'admin' ? 'bg-purple-500/10 text-purple-500' : 'bg-slate-700 text-slate-400'}`}>
                                {u.role === 'admin' ? <Shield size={20} /> : <User size={20} />}
                            </div>
                            <div>
                                <h3 className="font-bold">{u.name}</h3>
                                <p className="text-sm text-muted">@{u.username} • <span className="uppercase text-xs">{u.role}</span></p>
                            </div>
                        </div>

                        {u.id !== currentUser.id && (
                            <Button
                                variant="ghost"
                                className="text-red-400 hover:bg-red-900/20"
                                onClick={() => {
                                    if (window.confirm('Delete this user?')) deleteUser(u.id);
                                }}
                            >
                                <Trash2 size={18} />
                            </Button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Users;
