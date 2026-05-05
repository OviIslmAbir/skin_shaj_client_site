import React, { useEffect, useState } from 'react';
import { FaUserShield, FaTrashAlt, FaCircle } from 'react-icons/fa';
import toast from 'react-hot-toast';

const ManageUsers = () => {
    const [users, setUsers] = useState([]);

    const fetchUsers = async () => {
        const res = await fetch('https://skin-shaj-server.vercel.app/users');
        const data = await res.json();
        setUsers(data);
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleMakeAdmin = async (user) => {
        try {
            const res = await fetch(`https://skin-shaj-server.vercel.app/users/admin/${user._id}`, {
                method: 'PATCH'
            });
            const data = await res.json();
            if (data.modifiedCount > 0) {
                fetchUsers();
                toast.success(`${user.name} is now an Admin!`);
            }
        } catch (error) {
            toast.error("Failed to make admin");
        }
    };

    const handleDelete = async (user) => {
        if (!window.confirm(`Are you sure you want to delete ${user.name}?`)) return;
        try {
            const res = await fetch(`https://skin-shaj-server.vercel.app/users/${user._id}`, {
                method: 'DELETE'
            });
            const data = await res.json();
            if (data.deletedCount > 0) {
                setUsers(users.filter(u => u._id !== user._id));
                toast.success(`${user.name} has been deleted!`);
            }
        } catch (error) {
            toast.error("Failed to delete user");
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-10">
            <h2 className="text-2xl md:text-3xl font-black text-white uppercase italic mb-8 tracking-tighter text-center md:text-left">
                User Management
            </h2>
            
            <div className="bg-white/[0.02] border border-white/5 rounded-[24px] md:rounded-[32px] overflow-hidden backdrop-blur-xl">
                
                {/* --- Desktop View Table (Visible on md and up) --- */}
                <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/[0.05] text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                <th className="p-6">#</th>
                                <th className="p-6">User Name</th>
                                <th className="p-6">Email</th>
                                <th className="p-6">Role</th>
                                <th className="p-6 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {users.map((user, index) => (
                                <tr key={user._id} className="hover:bg-emerald-500/[0.02] transition-colors">
                                    <td className="p-6 text-white text-sm">{index + 1}</td>
                                    <td className="p-6 text-white font-bold text-sm">{user.name}</td>
                                    <td className="p-6 text-slate-400 text-sm">{user.email}</td>
                                    <td className="p-6">
                                        {user.role === 'admin' ? 
                                            <span className="text-emerald-500 text-[10px] font-black uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full">Admin</span> 
                                            : 
                                            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full">User</span>
                                        }
                                    </td>
                                    <td className="p-6">
                                        <div className="flex justify-center gap-3">
                                            {user.role !== 'admin' && (
                                                <button onClick={() => handleMakeAdmin(user)} className="p-3 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-500 hover:text-black rounded-xl transition-all" title="Make Admin">
                                                    <FaUserShield size={16} />
                                                </button>
                                            )}
                                            <button onClick={() => handleDelete(user)} className="p-3 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white rounded-xl transition-all">
                                                <FaTrashAlt size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* --- Mobile View Cards (Visible on Small screens) --- */}
                <div className="md:hidden grid grid-cols-1 gap-0 divide-y divide-white/5">
                    {users.map((user, index) => (
                        <div key={user._id} className="p-6 flex flex-col gap-4 bg-white/[0.01]">
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-3">
                                    <span className="text-[10px] font-black text-slate-600 bg-white/5 w-6 h-6 flex items-center justify-center rounded-full">
                                        {index + 1}
                                    </span>
                                    <div>
                                        <h4 className="text-white font-bold text-base leading-tight">{user.name}</h4>
                                        <p className="text-slate-500 text-xs mt-1">{user.email}</p>
                                    </div>
                                </div>
                                {user.role === 'admin' ? 
                                    <span className="text-emerald-500 text-[8px] font-black uppercase tracking-widest bg-emerald-500/10 px-2 py-1 rounded-md">Admin</span> 
                                    : 
                                    <span className="text-slate-500 text-[8px] font-black uppercase tracking-widest bg-white/5 px-2 py-1 rounded-md">User</span>
                                }
                            </div>

                            <div className="flex items-center justify-between mt-2 border-t border-white/5 pt-4">
                                <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Controls</span>
                                <div className="flex gap-2">
                                    {user.role !== 'admin' && (
                                        <button 
                                            onClick={() => handleMakeAdmin(user)}
                                            className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl active:scale-90 transition-transform"
                                        >
                                            <FaUserShield size={18} />
                                        </button>
                                    )}
                                    <button 
                                        onClick={() => handleDelete(user)}
                                        className="p-3 bg-rose-500/10 text-rose-500 rounded-xl active:scale-90 transition-transform"
                                    >
                                        <FaTrashAlt size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default ManageUsers;