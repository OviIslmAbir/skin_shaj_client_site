import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../Components/AuthProvider/AuthProvider';
import { FiPackage, FiTruck, FiCheckCircle, FiClock, FiShoppingBag } from 'react-icons/fi';

const MyOrder = () => {
    const { user } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.email) {
            setLoading(true);
            fetch(`https://skin-shaj-server.vercel.app/all-orders?email=${user.email}`)
                .then(res => res.json())
                .then(data => {
                    setOrders(data);
                    setLoading(false);
                })
                .catch(() => setLoading(false));
        }
    }, [user?.email]);


    const formatOrderTime = (dateString) => {
        if (!dateString) return "N/A";
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('en-US', {
            hour: 'numeric',
            minute: 'numeric',
            hour12: true,
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        }).format(date);
    };

    const getStatusIcon = (status) => {
        const s = status?.toLowerCase();
        switch (s) {
            case 'pending': return <FiClock className="text-amber-500" />;
            case 'shipped': return <FiTruck className="text-blue-500" />;
            case 'delivered': return <FiCheckCircle className="text-green-500" />;
            default: return <FiPackage className="text-slate-400" />;
        }
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center font-mono text-indigo-600 animate-pulse uppercase tracking-widest">
            Fetching Transmissions...
        </div>
    );

    return (
        <div className="min-h-screen bg-[#F8F9FA] pt-24 pb-12 px-4 md:px-10">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-2xl md:text-4xl font-black text-slate-900 mb-10 uppercase tracking-tighter">
                    My <span className="text-indigo-600">History</span>
                </h1>
                
                {orders.length === 0 ? (
                    <div className="bg-white p-16 rounded-[3rem] text-center shadow-sm border border-slate-100">
                        <FiPackage className="mx-auto text-6xl text-slate-200 mb-4" />
                        <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">No orders records found</p>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {orders.map((order) => {
                            const totalQuantity = order.items?.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0) || 0;

                            return (
                                <div key={order._id} className="bg-white p-6 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                        
                                        {/* Left Side: Icon & Product Info */}
                                        <div className="flex gap-6 items-start">
                                            <div className="w-14 h-14 md:w-20 md:h-20 bg-slate-50 rounded-[1.5rem] flex-shrink-0 flex items-center justify-center text-2xl md:text-3xl group-hover:bg-indigo-50 transition-colors">
                                                {getStatusIcon(order.status)}
                                            </div>
                                            
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-3">
                                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                                        ID: {order._id.slice(-8)}
                                                    </p>
                                                    <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase">
                                                        {totalQuantity} {totalQuantity > 1 ? 'Items' : 'Item'}
                                                    </span>
                                                </div>
                                                
                                                <h3 className="text-lg md:text-xl font-bold text-slate-900 leading-tight">
                                                    {order.items && order.items.length > 0 
                                                      ? (order.items.length > 1 
                                                         ? `${order.items[0].name} & More` 
                                                         : order.items[0].name)
                                                      : "Package Contents"}
                                                </h3>

                                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-500 text-xs font-bold uppercase tracking-tight">
                                                    <div className="flex items-center gap-1">
                                                        <FiClock size={14} className="text-slate-300"/>
                                                        {formatOrderTime(order.orderDate || order.date)}
                                                    </div>
                                                    <div className="flex items-center gap-1 text-indigo-500">
                                                        <FiShoppingBag size={14}/>
                                                        Qty: {totalQuantity}
                                                    </div>
                                                </div>
                                                
                                                <div className="pt-2">
                                                    <span className={`inline-block px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.1em] border ${
                                                        order.status === 'delivered' ? 'bg-green-50 border-green-100 text-green-600' : 'bg-slate-50 border-slate-100 text-slate-500'
                                                    }`}>
                                                        {order.status || 'Processing'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right Side: Total Price */}
                                        <div className="w-full md:w-auto flex md:flex-col justify-between items-center md:items-end border-t md:border-t-0 pt-6 md:pt-0 border-slate-50">
                                            <div className="text-left md:text-right">
                                                <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Total Amount</p>
                                                <p className="text-2xl md:text-4xl font-black text-slate-900">
                                                    ৳{order.totalPrice || order.total || 0}
                                                </p>
                                            </div>
                                            <button className="md:mt-4 px-6 py-2 rounded-xl bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all active:scale-95 shadow-lg shadow-slate-200">
                                                Details
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyOrder;