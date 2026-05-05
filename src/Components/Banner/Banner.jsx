import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiShoppingBag, FiShield } from 'react-icons/fi';

const Banner = () => {
    return (
        <section className="relative w-full min-h-[550px] lg:h-[650px] overflow-hidden bg-[#fafafa] flex items-center">
            {/* Background Decorative Gradients */}
            <div className="absolute top-[-10%] right-[-5%] w-[350px] h-[350px] bg-indigo-100 rounded-full blur-[120px] opacity-60"></div>
            <div className="absolute bottom-[-10%] left-[-5%] w-[450px] h-[450px] bg-purple-100 rounded-full blur-[150px] opacity-60"></div>

            <div className="container mx-auto px-6 h-full flex flex-col lg:flex-row items-center justify-between py-16 lg:py-0">
                
                {/* Left Side: Content */}
                <div className="w-full lg:w-1/2 flex flex-col z-10 text-center lg:text-left">
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <span className="inline-block px-5 py-2 bg-white shadow-sm border border-slate-100 text-indigo-600 text-[10px] font-black tracking-[0.25em] rounded-full mb-8 uppercase">
                            Premium Essentials 2026
                        </span>
                        <h1 className="text-5xl lg:text-8xl font-black text-slate-900 leading-[0.95] mb-8 tracking-tighter">
                            Pure <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">
                                Radiance.
                            </span>
                        </h1>
                        <p className="text-slate-500 text-lg lg:text-xl max-w-lg mb-12 leading-relaxed mx-auto lg:mx-0">
                            Experience the magic of clinical formulations. 100% authentic skincare curated just for your natural glow.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start">
                            <motion.button 
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                className="group px-12 py-5 bg-slate-900 text-white rounded-2xl font-bold text-sm tracking-widest flex items-center gap-3 shadow-[0_20px_40px_rgba(0,0,0,0.1)] transition-all"
                            >
                                <FiShoppingBag className="text-lg" />
                                SHOP COLLECTION
                                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </motion.button>

                            <button className="px-10 py-5 text-slate-900 font-bold text-sm tracking-widest hover:text-indigo-600 transition-colors border-b-2 border-transparent hover:border-indigo-100">
                                VIEW OFFERS
                            </button>
                        </div>
                    </motion.div>

                    {/* Trust Indicators */}
                    <div className="mt-14 flex items-center justify-center lg:justify-start gap-10 opacity-70">
                        <div className="flex flex-col">
                            <span className="text-3xl font-black text-slate-900 italic">12k+</span>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Happy Clients</span>
                        </div>
                        <div className="h-10 w-[1px] bg-slate-200"></div>
                        <div className="flex flex-col">
                            <span className="text-3xl font-black text-slate-900 italic">4.9/5</span>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Top Rated</span>
                        </div>
                    </div>
                </div>

                {/* Right Side: Image/Visual Section */}
                <div className="w-full lg:w-1/2 mt-20 lg:mt-0 relative flex justify-center lg:justify-end">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="relative w-[320px] h-[420px] md:w-[450px] md:h-[580px]"
                    >
                        {/* Main Image Container */}
                        <div className="absolute inset-0 bg-white rounded-[60px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border-[10px] border-white ring-1 ring-slate-100">
                             <img 
                                src="https://i.ibb.co/Y7MMDX05/663262629-122189538950834822-4141008457607551494-n.jpg" 
                                alt="SkinShaj Authentic Product" 
                                className="w-full h-full object-cover opacity-95 transition-transform duration-700 hover:scale-105"
                             />
                        </div>

                        {/* Floating Badge: Authenticity */}
                        <motion.div 
                            animate={{ y: [0, -12, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute -top-6 -left-8 bg-white/90 backdrop-blur-md p-5 rounded-3xl shadow-2xl z-20 flex items-center gap-4 border border-white"
                        >
                            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-100">
                                <FiShield className="text-2xl" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Guaranteed</p>
                                <p className="text-sm font-black text-slate-900">100% Authentic</p>
                            </div>
                        </motion.div>

                        {/* Floating Badge: Price/Discount */}
                        <motion.div 
                            animate={{ y: [0, 12, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                            className="absolute bottom-12 -right-6 bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-7 rounded-[20px] shadow-2xl z-20"
                        >
                            <div className="text-center">
                                <p className="text-indigo-100 text-[10px] font-bold uppercase tracking-widest mb-1">Limited Offer</p>
                                <p className="text-3xl font-black">25% OFF</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default Banner;