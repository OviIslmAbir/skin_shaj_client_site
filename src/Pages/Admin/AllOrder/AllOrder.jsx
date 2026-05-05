import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Package, Truck, CheckCircle, Trash2, MapPin, Phone, CreditCard } from 'lucide-react';

const ManageOrders = () => {
    const [orders, setOrders] = useState([]);

    // Fetch Orders Function
    const fetchOrders = useCallback(async () => {
        try {
            const res = await axios.get('https://skin-shaj-server.vercel.app/all-orders');
            setOrders(res.data);
        } catch (error) {
            console.error("Error fetching orders:", error);
            toast.error("Failed to sync with terminal");
        }
    }, []);

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    // Status Update Functionality (Shipped/Delivered)
const handleStatusUpdate = async (id, newStatus) => {
    try {
        const res = await axios.patch(`https://skin-shaj-server.vercel.app/orders/${id}`, { status: newStatus });
        
        if (res.data.modifiedCount > 0) {
            toast.success(`Order: ${newStatus}`);

            setOrders(prevOrders => 
                prevOrders.map(order => 
                    order._id === id ? { ...order, status: newStatus } : order
                )
            );
        }
    } catch (error) {
        toast.error("Status update failed");
    }
};

    // Delete Functionality
    const handleDeleteOrder = async (id) => {
        if (window.confirm("Permanent Purge: Are you sure?")) {
            try {
                const res = await axios.delete(`https://skin-shaj-server.vercel.app/orders/${id}`);
                if (res.data.deletedCount > 0) {
                    toast.success("Order Purged Successfully", {
                        icon: '🔥',
                        style: { background: '#7f1d1d', color: '#fff' }
                    });
                    setOrders(prevOrders => prevOrders.filter(order => order._id !== id));
                }
            } catch (error) {
                toast.error("System Error: Could not delete record");
            }
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] text-slate-300 p-4 md:p-10 font-sans selection:bg-amber-500/30">
            <div className="max-w-7xl mx-auto">
                
                {/* Header Section */}
                <div className="relative mb-12">
                    <div className="absolute -left-12 -top-12 w-64 h-64 bg-amber-600/5 blur-[120px] rounded-full"></div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <h2 className="text-4xl md:text-6xl font-black tracking-tighter flex items-center gap-6">
                                <div className="p-4 bg-slate-900 rounded-[2rem] border border-slate-800 shadow-2xl relative overflow-hidden">
                                    <Package className="text-amber-500 w-10 h-10 relative z-10" />
                                    <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent"></div>
                                </div>
                                <span className="bg-gradient-to-r from-white via-slate-200 to-slate-500 bg-clip-text text-transparent uppercase italic">
                                    Order Management
                                </span>
                            </h2>
                            <div className="flex items-center gap-3 mt-4">
                                <span className="h-[2px] w-12 bg-amber-500"></span>
                                <p className="text-amber-500 text-[10px] font-black tracking-[0.4em] uppercase opacity-80">Operational Database v3.0</p>
                            </div>
                        </div>
                        <div className="bg-slate-900/50 border border-slate-800 px-6 py-3 rounded-2xl backdrop-blur-md">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-1">Total Active Orders</span>
                            <span className="text-3xl font-black text-white font-mono">{orders?.length.toString().padStart(2, '0')}</span>
                        </div>
                    </div>
                </div>

                {/* --- Enhanced Desktop Table --- */}
                <div className="hidden md:block overflow-hidden rounded-[2.5rem] border border-slate-800 bg-slate-900/20 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-950/80 border-b border-slate-800">
                                <th className="py-8 px-10 text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">Customer Info</th>
                                <th className="py-8 px-10 text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">Order Details</th>
                                <th className="py-8 px-10 text-[11px] font-black uppercase tracking-[0.2em] text-amber-500">Net Value</th>
                                <th className="py-8 px-10 text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">Process State</th>
                                <th className="py-8 px-10 text-[11px] font-black uppercase tracking-[0.2em] text-center">Execute</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50">
                            {orders.map((order) => (
                                <tr key={order._id} className="group hover:bg-white/[0.02] transition-all duration-300">
                                    <td className="py-8 px-10">
                                        <div className="text-lg font-black text-white group-hover:text-amber-400 transition-colors tracking-tight mb-2 uppercase">{order.fullName}</div>
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2 text-[13px] text-slate-400 font-medium italic">
                                                <MapPin size={14} className="text-amber-500/70" />
                                                {order.address}
                                            </div>
                                            <div className="flex items-center gap-2 text-[13px] text-amber-500/90 font-mono font-bold tracking-tighter">
                                                <Phone size={14} />
                                                {order.phone}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-8 px-10">
                                        <div className="flex flex-col gap-2">
                                            {order.items?.map((item, idx) => (
                                                <div key={idx} className="flex items-center gap-3 bg-slate-950/40 p-2 rounded-xl border border-slate-800/50">
                                                    <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                                                    <span className="text-xs font-bold text-slate-300 uppercase tracking-tight">
                                                        {item.name} <span className="text-amber-500 ml-1">× {item.quantity}</span>
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </td>
                                    <td className="py-8 px-10">
                                        <div className="flex items-center gap-2 text-2xl font-black text-white italic">
                                            <span className="text-amber-500 text-sm not-italic">৳</span>{order.total}
                                        </div>
                                        <div className="text-[10px] text-slate-500 mt-1 uppercase font-bold flex items-center gap-1">
                                            <CreditCard size={10}/> Paid via COD
                                        </div>
                                    </td>
                                    <td className="py-8 px-10">
                                        <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-[10px] font-black uppercase border shadow-lg transition-all duration-500 ${
                                            order.status === 'Delivered' 
                                            ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 shadow-emerald-500/5' 
                                            : 'bg-amber-500/10 border-amber-500/40 text-amber-500 shadow-amber-500/5'
                                        }`}>
                                            <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${order.status === 'Delivered' ? 'bg-emerald-400' : 'bg-amber-500'}`}></div>
                                            {order.status}
                                        </div>
                                    </td>
                                    <td className="py-8 px-10 text-center">
                                        <div className="flex justify-center gap-3">
                                            {order.status !== 'Delivered' ? (
                                                <>
                                                    <button 
                                                        title="Mark as Shipped"
                                                        onClick={() => handleStatusUpdate(order._id, 'Shipped')} 
                                                        className="p-3.5 bg-slate-800 hover:bg-amber-600 text-white rounded-2xl border border-slate-700 transition-all active:scale-90 hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]"
                                                    >
                                                        <Truck size={20} />
                                                    </button>
                                                    <button 
                                                        title="Mark as Delivered"
                                                        onClick={() => handleStatusUpdate(order._id, 'Delivered')} 
                                                        className="p-3.5 bg-slate-800 hover:bg-emerald-600 text-white rounded-2xl border border-slate-700 transition-all active:scale-90 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                                                    >
                                                        <CheckCircle size={20} />
                                                    </button>
                                                </>
                                            ) : (
                                                <button 
                                                    title="Purge Record"
                                                    onClick={() => handleDeleteOrder(order._id)} 
                                                    className="p-3.5 bg-rose-500/10 text-rose-500 hover:bg-rose-600 hover:text-white rounded-2xl border border-rose-500/20 transition-all active:scale-90"
                                                >
                                                    <Trash2 size={20} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

{/* --- Mobile View --- */}
<div className="grid grid-cols-1 gap-8 md:hidden">
    {orders.map((order) => (
        <div key={order._id} className="relative overflow-hidden rounded-[3rem] bg-slate-900/60 border border-slate-800 p-8 shadow-2xl">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-2xl font-black text-white uppercase italic leading-none mb-2">{order.fullName}</h3>
                    <div className="flex items-center gap-2 text-amber-500 font-mono font-bold text-sm bg-amber-500/5 px-3 py-1 rounded-full w-fit">
                        <Phone size={14} />
                        {order.phone}
                    </div>
                </div>
                <div className="text-2xl font-black italic text-amber-500">৳{order.total}</div>
            </div>

            <div className="mb-6 flex items-start gap-2 text-slate-400 text-sm italic">
                <MapPin size={16} className="text-amber-500 shrink-0 mt-1" />
                <span>{order.address}</span>
            </div>

            <div className="space-y-3 mb-8 border-y border-slate-800/50 py-6">
                <div className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] mb-2">Ordered Items:</div>
                {order.items?.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm font-bold uppercase tracking-tight">
                        <span className="text-slate-300">{item.name}</span>
                        <span className="text-amber-500">x{item.quantity}</span>
                    </div>
                ))}
            </div>

            <div className="flex gap-4">
                {order.status !== 'Delivered' ? (
                    <>
                        <button onClick={() => handleStatusUpdate(order._id, 'Shipped')} className="flex-1 py-5 bg-slate-800 text-amber-400 border border-slate-700 rounded-3xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-2">
                            <Truck size={18}/> Shipped
                        </button>
                        <button onClick={() => handleStatusUpdate(order._id, 'Delivered')} className="flex-1 py-5 bg-amber-600 text-white rounded-3xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-amber-900/40">
                            <CheckCircle size={18}/> Deliver
                        </button>
                    </>
                ) : (
                    <button onClick={() => handleDeleteOrder(order._id)} className="w-full py-5 bg-rose-500/10 text-rose-500 border border-rose-500/20 rounded-3xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-2">
                        <Trash2 size={18}/> Wipe Record
                    </button>
                )}
            </div>
        </div>
    ))}
</div>
            </div>
        </div>
    );
};

export default ManageOrders;