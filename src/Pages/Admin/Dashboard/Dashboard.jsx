import React, { useContext, useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { 
    FaPlus, FaUsers, FaBox, FaHome, FaSignOutAlt, 
    FaBars, FaTimes, FaFingerprint, FaWaveSquare,FaShieldAlt  , FaDolly  
} from "react-icons/fa";
import { motion, AnimatePresence } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { AuthContext } from '../../../Components/AuthProvider/AuthProvider';
import AdminHome from '../../../Components/AdminHome/AdminHome';

const Dashboard = () => {
    const { user, logOut } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());

    // Dynamic Clock Update
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // Page Title Update
    useEffect(() => {
        const path = location.pathname.split("/").pop();
        const formattedTitle = path === "dashboard" ? "System Control" : 
                               path.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
        document.title = `${formattedTitle} | Skinshaj Nexus`;
        
        setIsSidebarOpen(false);
    }, [location]);

    const handleLogOut = () => {
        logOut()
            .then(() => {
                toast.success("Secure Session Terminated!");
                navigate("/");
            })
            .catch(error => console.error(error));
    };

    const menuItems = (
        <div className="space-y-3">
            <div className="flex items-center gap-3 px-4 mb-6">
                <div className="relative">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping absolute"></div>
                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div>
                </div>
                <p className="text-[10px] uppercase tracking-[5px] text-slate-500 font-black">Management Core</p>
            </div>
            
            {[
                { to: "/dashboard/adminHome", icon: <FaShieldAlt />, label: "Admin Home", color: "from-blue-600/20" },
                { to: "/dashboard/all-orders", icon: <FaDolly />, label: "Order Matrix", color: "from-blue-600/20" },
                { to: "/dashboard/add-product", icon: <FaPlus />, label: "ADD Item", color: "from-emerald-600/20" },
                { to: "/dashboard/manage-items", icon: <FaBox />, label: "Inventory Hub", color: "from-indigo-600/20" },
                { to: "/dashboard/all-users", icon: <FaUsers />, label: "User Database", color: "from-cyan-600/20" },
            ].map((item) => (
                <li key={item.to} className="list-none group">
                    <NavLink 
                        to={item.to} 
                        onClick={() => setIsSidebarOpen(false)} 
                        className={({ isActive }) => `
                            flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-500 relative overflow-hidden border
                            ${isActive 
                                ? `bg-gradient-to-r ${item.color} to-transparent text-white border-indigo-500/50 shadow-[0_0_15px_rgba(79,70,229,0.2)]` 
                                : 'text-slate-500 border-transparent hover:text-white hover:bg-white/5 hover:border-white/10'
                            }
                        `}
                    >
                        <span className="text-lg z-10 group-hover:rotate-[360deg] transition-transform duration-700">{item.icon}</span>
                        <span className="font-bold tracking-widest z-10 uppercase text-[11px]">{item.label}</span>
                        <div className="absolute inset-0 w-[2px] h-full bg-indigo-500/50 -left-1 group-hover:left-full transition-all duration-1000"></div>
                    </NavLink>
                </li>
            ))}
            
            <div className="py-6 flex justify-center">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-slate-800 to-transparent"></div>
            </div>
            
            <p className="text-[10px] uppercase tracking-[5px] text-slate-600 font-black mb-4 ml-4">External Navigation</p>
            <li>
                <NavLink to="/" className="flex items-center gap-4 px-5 py-3 text-slate-500 hover:text-emerald-400 transition-colors group">
                    <FaHome className="group-hover:scale-125 transition-transform" /> <span className="text-[11px] font-bold uppercase tracking-wider">Back To Home</span>
                </NavLink>
            </li>
            <li className="mt-4">
                <button onClick={handleLogOut} className="flex items-center gap-4 px-5 py-3 text-red-500/70 hover:text-red-400 transition-colors group w-full">
                    <FaSignOutAlt className="group-hover:-translate-x-1 transition-transform" /> <span className="text-[11px] font-bold uppercase tracking-wider">Terminate Session</span>
                </button>
            </li>
        </div>
    );

    return (
        <div className="flex bg-[#03040a] min-h-screen font-sans text-slate-300 overflow-hidden selection:bg-indigo-500/30">
            <Toaster position="bottom-right" toastOptions={{ style: { background: '#080910', color: '#fff', border: '1px solid #1e293b' }}} />

            {/* Grid Background */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03]" 
                  style={{backgroundImage: `linear-gradient(#4f46e5 1px, transparent 1px), linear-gradient(90deg, #4f46e5 1px, transparent 1px)`, backgroundSize: '45px 45px'}}>
            </div>

            {/* Sidebar - Desktop */}
            <aside className="w-80 bg-[#080910] border-r border-white/5 p-8 relative hidden lg:flex flex-col z-50 shadow-[10px_0_30px_rgba(0,0,0,0.5)]">
                <div className="flex items-center gap-4 mb-14">
                    <div className="p-3 bg-emerald-600/10 border border-emerald-500/30 rounded-2xl relative group">
                        <FaFingerprint className="text-emerald-500 text-2xl group-hover:text-cyan-400 transition-colors" />
                        <div className="absolute -inset-1 bg-emerald-500/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    <div>
                        <h2 className="text-xl font-black italic tracking-tighter text-white uppercase">Skinshaj <span className="text-emerald-500">Nexus</span></h2>
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                            <span className="text-[8px] text-slate-500 font-bold tracking-[3px] uppercase">Secure Admin Panel</span>
                        </div>
                    </div>
                </div>
                
                <nav className="flex-1 overflow-y-auto no-scrollbar pr-2">
                    {menuItems}
                </nav>

                {/* Performance HUD */}
                <div className="mt-8 p-5 bg-white/[0.02] border border-white/5 rounded-2xl backdrop-blur-md">
                    <div className="flex justify-between items-center mb-3">
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Inventory Flow</span>
                        <FaWaveSquare className="text-emerald-500 animate-pulse text-[10px]" />
                    </div>
                    <div className="flex gap-1 h-8 items-end">
                        {[50, 80, 45, 95, 70, 85, 40, 90].map((h, i) => (
                            <motion.div 
                                key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }}
                                transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse', delay: i * 0.15 }}
                                className="flex-1 bg-emerald-500/30 rounded-t-sm"
                            />
                        ))}
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
                
                {/* Header */}
                <header className="p-6 flex-shrink-0">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
                        className="bg-white/[0.03] border border-white/10 backdrop-blur-2xl rounded-3xl p-5 flex justify-between items-center"
                    >
                        <div className="flex items-center gap-6">
                            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden text-emerald-400 text-2xl p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-all"><FaBars /></button>
                            
                            <div className="hidden md:block border-l-2 border-emerald-500/50 pl-5">
                                <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[4px]">System Active</p>
                                <h3 className="text-md font-black text-white tracking-widest uppercase">Root Administrator</h3>
                            </div>
                        </div>

                        {/* Clock HUD */}
                        <div className="hidden xl:flex flex-col items-center">
                            <div className="text-[9px] text-slate-500 font-black uppercase tracking-[5px] mb-1">Live Sync Time</div>
                            <div className="text-lg font-mono font-bold text-white bg-white/5 px-4 py-1 rounded-lg border border-white/5">
                                {currentTime.toLocaleTimeString([], { hour12: false })}
                                <span className="text-emerald-500 ml-1">.NXS</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-5">
                            <div className="text-right hidden sm:block">
                                <p className="text-xs font-black text-white uppercase tracking-tight">{user?.displayName || "Skinshaj Admin"}</p>
                                <div className="flex items-center justify-end gap-2">
                                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_5px_#10b981]"></span>
                                    <p className="text-[9px] text-slate-500 font-bold uppercase">Authorized Access</p>
                                </div>
                            </div>
                            <motion.div whileHover={{ rotate: 5, scale: 1.1 }} className="relative group">
                                <div className="absolute inset-0 bg-emerald-600 blur-xl opacity-20 group-hover:opacity-60 transition-opacity"></div>
                                <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-white/10 relative z-10 bg-slate-800">
                                     {user?.photoURL ? <img src={user.photoURL} className="w-full h-full object-cover" alt="avatar" /> : <div className="h-full flex items-center justify-center font-black text-emerald-500">SA</div>}
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </header>

                {/* Viewport Content */}
                <main className="flex-1 overflow-y-auto px-6 pb-6 custom-scrollbar">
                    <div className="max-w-[1600px] mx-auto h-full">
                        <motion.div 
                            key={location.pathname}
                            initial={{ opacity: 0, y: 20 }} 
                            animate={{ opacity: 1, y: 0 }} 
                            transition={{ duration: 0.5, ease: "circOut" }}
                            className="bg-white/[0.01] border border-white/5 rounded-[40px] p-8 min-h-full shadow-inner"
                        >
                            <Outlet />
                            
                        </motion.div>
                    </div>
                </main>
            </div>

            {/* Mobile Drawer Navigation */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <>
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setIsSidebarOpen(false)}
                            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md lg:hidden"
                        />
                        <motion.div 
                            initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="fixed left-0 top-0 h-full w-80 z-[110] bg-[#080910] p-8 border-r border-emerald-500/30 lg:hidden shadow-[0_0_50px_rgba(16,185,129,0.1)]"
                        >
                            <div className="flex justify-between items-center mb-12">
                                <h2 className="text-xl font-black tracking-widest text-white uppercase italic">Skinshaj</h2>
                                <button onClick={() => setIsSidebarOpen(false)} className="text-slate-400 p-3 bg-white/5 rounded-2xl"><FaTimes /></button>
                            </div>
                            {menuItems}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Dashboard;