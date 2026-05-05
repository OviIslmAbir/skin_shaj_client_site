import React from 'react';
import { FiTruck, FiShield, FiRefreshCw } from 'react-icons/fi';

const Trust = () => {
    return (
        <section className="py-20 bg-slate-50 border-y border-slate-100">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                    
                    {/* Fast Delivery */}
                    <div className="flex flex-col items-center text-center group">
                        <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center text-indigo-600 text-3xl mb-8 transition-transform duration-300 group-hover:-translate-y-2">
                            <FiTruck />
                        </div>
                        <h4 className="text-xl font-black text-slate-900 mb-3 tracking-tight">Express Shipping</h4>
                        <p className="text-slate-500 text-sm leading-relaxed max-w-[250px]">
                            Reliable home delivery within 24 to 48 hours across the capital.
                        </p>
                    </div>

                    {/* Authentication */}
                    <div className="flex flex-col items-center text-center group">
                        <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center text-indigo-600 text-3xl mb-8 transition-transform duration-300 group-hover:-translate-y-2">
                            <FiShield />
                        </div>
                        <h4 className="text-xl font-black text-slate-900 mb-3 tracking-tight">Certified Authentic</h4>
                        <p className="text-slate-500 text-sm leading-relaxed max-w-[250px]">
                            Directly imported from UK and USA. We guarantee 100% genuine products.
                        </p>
                    </div>

                    {/* Returns */}
                    <div className="flex flex-col items-center text-center group">
                        <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center text-indigo-600 text-3xl mb-8 transition-transform duration-300 group-hover:-translate-y-2">
                            <FiRefreshCw />
                        </div>
                        <h4 className="text-xl font-black text-slate-900 mb-3 tracking-tight">Hassle-Free Returns</h4>
                        <p className="text-slate-500 text-sm leading-relaxed max-w-[250px]">
                            Not satisfied with your purchase? Enjoy a seamless exchange process.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Trust;