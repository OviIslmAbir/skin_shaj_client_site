import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaBoxOpen, FaTruckLoading, FaChartLine, FaWallet, FaBolt } from "react-icons/fa";
import axios from 'axios'; 

const AdminHome = () => {
    const [statsData, setStatsData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('https://skin-shaj-server.vercel.app/admin-stats') 
            .then(res => {
                console.log("Stats Data from Backend:", res.data);
                setStatsData(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Stats fetching error:", err);
                setLoading(false);
            });
    }, []);

    const stats = [
        { 
            id: 1, 
            label: "Total Products", 
            value: loading ? "..." : statsData?.totalProducts || 0, 
            icon: <FaBoxOpen />, 
            color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" 
        },

        { 
            id: 2, 
            label: "Total Sales", 
            value: loading ? "..." : `${Number(statsData?.totalSales || 0).toLocaleString()} Tk`,
            icon: <FaWallet />, 
            color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" 
        },
        { 
            id: 3, 
            label: "Total Delivered", 
            value: loading ? "..." : statsData?.totalDelivered || 0, 
            icon: <FaTruckLoading />, 
            color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/20" 
        },
        { 
            id: 4, 
            label: "Growth Rate", 
            value: loading ? "..." : `+${statsData?.growthRate || 0}%`, 
            icon: <FaChartLine />, 
            color: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/20" 
        },
    ];

    if (loading) return <div className="text-center text-white p-20 uppercase tracking-[5px] animate-pulse">Synchronizing Nexus Data...</div>;
    
    return (
        <div className="space-y-10">
            {/* Welcome Banner */}
            <header className="relative overflow-hidden rounded-[30px] p-10 border border-white/5 bg-gradient-to-br from-indigo-900/20 to-transparent">
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                        <FaBolt className="text-emerald-400 animate-pulse" />
                        <span className="text-[10px] font-black tracking-[4px] text-emerald-400 uppercase">System Intelligence</span>
                    </div>
                    <h1 className="text-4xl font-black text-white tracking-tighter mb-2 italic uppercase">
                        Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">Master Admin</span>
                    </h1>
                    <p className="text-slate-400 max-w-lg text-sm leading-relaxed font-medium">
                        Nexus Core is operational. All systems are synchronized and monitoring live inventory flow across all sectors.
                    </p>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full"></div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5, borderColor: 'rgba(255,255,255,0.1)' }}
                        className={`p-6 rounded-3xl border ${stat.border} ${stat.bg} backdrop-blur-xl relative group transition-all duration-500`}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-4 rounded-2xl bg-black/40 ${stat.color} text-xl shadow-inner group-hover:scale-110 transition-transform`}>
                                {stat.icon}
                            </div>
                            <div className="h-1 w-12 bg-white/5 rounded-full overflow-hidden">
                                <motion.div 
                                    className={`h-full ${stat.color.replace('text', 'bg')}`}
                                    initial={{ width: 0 }} animate={{ width: '70%' }} transition={{ duration: 2 }}
                                />
                            </div>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
                            <h4 className="text-3xl font-black text-white tracking-tighter">{stat.value}</h4>
                        </div>
                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </motion.div>
                ))}
            </div>

            {/* Activity Chart Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-8 rounded-[40px] border border-white/5 bg-white/[0.02] h-80 relative overflow-hidden group">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-sm font-black text-white uppercase tracking-[3px]">Nexus Delivery Flow</h3>
                        <div className="flex gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                            <span className="w-2 h-2 rounded-full bg-slate-700"></span>
                        </div>
                    </div>
                    <div className="absolute bottom-0 left-0 w-full h-40 flex items-end gap-1 px-4 opacity-50 group-hover:opacity-80 transition-opacity">
                        {Array.from({ length: 30 }).map((_, i) => (
                            <motion.div 
                                key={i}
                                initial={{ height: 0 }}
                                animate={{ height: `${Math.random() * 100}%` }}
                                transition={{ repeat: Infinity, duration: 2, repeatType: 'reverse', delay: i * 0.05 }}
                                className="flex-1 bg-gradient-to-t from-emerald-500/40 to-cyan-500/10 rounded-t-full"
                            />
                        ))}
                    </div>
                </div>

                <div className="p-8 rounded-[40px] border border-white/5 bg-white/[0.02] flex flex-col justify-center items-center text-center">
                    <div className="relative w-32 h-32 mb-6">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                            <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" 
                                strokeDasharray="364.4" strokeDashoffset="100" strokeLinecap="round" className="text-emerald-500 shadow-[0_0_15px_#10b981]" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-2xl font-black text-white">72%</span>
                        </div>
                    </div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Efficiency Core</p>
                </div>
            </div>
        </div>
    );
};

export default AdminHome;