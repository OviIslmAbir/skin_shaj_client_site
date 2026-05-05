import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiHome, FiRefreshCcw } from 'react-icons/fi';

const ErrorPage = () => {
    return (
        <main className="min-h-screen bg-[#050505] flex items-center justify-center px-6 overflow-hidden relative">
            

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 blur-[150px] rounded-full"></div>
            <div className="absolute top-1/4 right-0 w-[300px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full"></div>


            <div className="relative z-10 text-center">
                

                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative inline-block"
                >
                    <h1 className="text-[120px] md:text-[220px] font-black text-white leading-none tracking-tighter opacity-10">
                        404
                    </h1>
                    <motion.div 
                        animate={{ 
                            x: [-2, 2, -2],
                            y: [1, -1, 1],
                            clipPath: [
                                "inset(20% 0 50% 0)",
                                "inset(80% 0 10% 0)",
                                "inset(10% 0 40% 0)",
                            ]
                        }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute inset-0 flex items-center justify-center text-[120px] md:text-[220px] font-black text-indigo-500 select-none"
                    >
                        404
                    </motion.div>
                </motion.div>


                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="space-y-4 -mt-6 md:-mt-12"
                >
                    <h2 className="text-xl md:text-3xl font-mono font-bold text-cyan-400 tracking-[0.2em] uppercase">
                        System_Protocol_Failure
                    </h2>
                    <p className="text-slate-500 font-medium max-w-lg mx-auto text-sm md:text-base leading-relaxed">
                        The coordinate you requested is corrupted or does not exist in the current mainframe. Returning to baseline is advised.
                    </p>
                </motion.div>


                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mt-12 flex flex-col md:flex-row items-center justify-center gap-6"
                >
                    <Link to="/">
                        <button className="group relative px-10 py-4 bg-transparent text-white font-black text-sm tracking-widest uppercase overflow-hidden border border-indigo-500/50 rounded-sm transition-all hover:shadow-[0_0_50px_rgba(79,70,229,0.4)]">
                            <span className="relative z-10 flex items-center gap-3">
                                <FiHome size={18} className="text-indigo-400 group-hover:rotate-12 transition-transform" />
                                Back To Home
                            </span>
                            <div className="absolute inset-0 bg-indigo-600 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300"></div>
                        </button>
                    </Link>

                    <button 
                        onClick={() => window.location.reload()}
                        className="flex items-center gap-3 text-slate-400 hover:text-cyan-400 font-mono text-xs tracking-tighter transition-colors uppercase group"
                    >
                        <FiRefreshCcw className="group-hover:rotate-180 transition-transform duration-700" />
                        Reload
                    </button>
                </motion.div>


                <div className="absolute top-0 -left-20 w-[1px] h-64 bg-gradient-to-b from-transparent via-indigo-500 to-transparent hidden lg:block"></div>
                <div className="absolute bottom-0 -right-20 w-[1px] h-64 bg-gradient-to-b from-transparent via-cyan-500 to-transparent hidden lg:block"></div>
            </div>


            <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
            

            <div className="absolute bottom-8 left-8 flex items-center gap-4 text-[10px] font-mono text-slate-700 tracking-widest uppercase">
                <span>Status: 404_Not_Found</span>
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>

            </div>
        </main>
    );
};

export default ErrorPage;