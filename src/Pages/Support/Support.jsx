import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMessageSquare, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';

const Support = () => {
    return (
        <main className="min-h-screen bg-[#FAFAFA] pt-32 pb-20 px-6 relative overflow-hidden">
            

            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100/50 blur-[120px] rounded-full opacity-60"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-100/50 blur-[120px] rounded-full opacity-60"></div>

            <div className="max-w-7xl mx-auto relative z-10">

                <div className="text-center mb-20">
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter uppercase"
                    >
                        SYSTEM <span className="text-indigo-600">SUPPORT</span>
                    </motion.h1>
                    <p className="text-slate-500 mt-4 font-mono tracking-widest uppercase text-xs font-bold">
                        Status: Online // How can we assist you today?
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    <div className="lg:col-span-1 space-y-4">
                        {[
                            { icon: <FiMail />, title: "Email Dispatch", detail: "support@skinshaj.com", color: "text-indigo-600", bg: "bg-indigo-50" },
                            { icon: <FiPhone />, title: "Voice Uplink", detail: "+880 1234 567 890", color: "text-blue-600", bg: "bg-blue-50" },
                            { icon: <FiMapPin />, title: "Neural Hub", detail: "Dhaka, Bangladesh", color: "text-purple-600", bg: "bg-purple-50" }
                        ].map((item, idx) => (
                            <motion.div 
                                key={idx}
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-8 bg-white border border-slate-100 rounded-[2rem] shadow-[0_10px_30px_rgba(0,0,0,0.02)] group hover:shadow-[0_20px_40px_rgba(79,70,229,0.08)] transition-all duration-500"
                            >
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl mb-6 ${item.bg} ${item.color}`}>
                                    {item.icon}
                                </div>
                                <h3 className="text-slate-900 font-bold text-lg mb-1">{item.title}</h3>
                                <p className="text-slate-500 text-sm font-medium">{item.detail}</p>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div 
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="lg:col-span-2 bg-white border border-slate-100 p-8 md:p-12 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.03)]"
                    >
                        <form className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Identity</label>
                                    <input type="text" placeholder="Your Name" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-900 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Comm Channel</label>
                                    <input type="email" placeholder="Email Address" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-900 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all" />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Transmission Data</label>
                                <textarea rows="5" placeholder="Describe your issue..." className="w-full bg-slate-50 border border-slate-100 rounded-[2rem] px-6 py-4 text-slate-900 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all resize-none"></textarea>
                            </div>

                            <button className="w-full md:w-auto px-12 py-5 bg-slate-900 text-white rounded-2xl font-bold text-sm tracking-widest uppercase hover:bg-indigo-600 shadow-xl hover:shadow-indigo-200 transition-all flex items-center justify-center gap-3 group">
                                <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>

                <div className="mt-20 border-t border-slate-100 pt-10 flex flex-wrap justify-center gap-12">
                    <div className="flex items-center gap-2 font-bold text-[10px] text-slate-400 tracking-widest uppercase">
                        <FiMessageSquare className="text-indigo-500" /> 24/7 Live Monitoring
                    </div>
                    <div className="flex items-center gap-2 font-bold text-[10px] text-slate-400 tracking-widest uppercase">
                        <FiSend className="text-indigo-500" /> Encrypted Transmission
                    </div>
                </div>
            </div>


            <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        </main>
    );
};

export default Support;