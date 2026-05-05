import React from 'react';
import { FiInstagram, FiFacebook, FiTwitter, FiMail, FiPhone, FiMapPin, FiTruck, FiShield, FiRefreshCw } from 'react-icons/fi';

const FooterSection = () => {
    return (
        <>


            {/* --- Main Footer --- */}
            <footer className="bg-white pt-20 pb-10 border-t border-slate-100">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                        
                        {/* Brand Info */}
                        <div className="flex flex-col gap-6">
                            <span className="text-3xl font-black tracking-tighter text-slate-900">
                                SKIN<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">SHAJ</span>
                            </span>
                            <p className="text-slate-500 text-sm leading-relaxed">
                                Your trusted destination for authentic skincare in Bangladesh. We bring the world's best clinical formulations to your doorstep.
                            </p>
                            <div className="flex gap-4">
                                <a href="#" className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center text-slate-600 hover:bg-indigo-600 hover:text-white transition-all">
                                    <FiFacebook />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center text-slate-600 hover:bg-indigo-600 hover:text-white transition-all">
                                    <FiInstagram />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full border border-slate-100 flex items-center justify-center text-slate-600 hover:bg-indigo-600 hover:text-white transition-all">
                                    <FiTwitter />
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-slate-900 font-black text-sm uppercase tracking-widest mb-8">Shop</h4>
                            <ul className="flex flex-col gap-4 text-slate-500 text-sm font-bold">
                                <li className="hover:text-indigo-600 cursor-pointer">New Arrivals</li>
                                <li className="hover:text-indigo-600 cursor-pointer">Best Sellers</li>
                                <li className="hover:text-indigo-600 cursor-pointer">Skincare Sets</li>
                                <li className="hover:text-indigo-600 cursor-pointer">Offers</li>
                            </ul>
                        </div>

                        {/* Support Links */}
                        <div>
                            <h4 className="text-slate-900 font-black text-sm uppercase tracking-widest mb-8">Support</h4>
                            <ul className="flex flex-col gap-4 text-slate-500 text-sm font-bold">
                                <li className="hover:text-indigo-600 cursor-pointer">Order Tracking</li>
                                <li className="hover:text-indigo-600 cursor-pointer">Shipping Policy</li>
                                <li className="hover:text-indigo-600 cursor-pointer">Privacy Policy</li>
                                <li className="hover:text-indigo-600 cursor-pointer">Contact Us</li>
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h4 className="text-slate-900 font-black text-sm uppercase tracking-widest mb-8">Contact</h4>
                            <div className="flex flex-col gap-5 text-slate-500 text-sm font-bold">
                                <div className="flex items-start gap-4">
                                    <FiMapPin className="text-indigo-600 text-lg mt-1" />
                                    <span>Dhaka, Bangladesh</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <FiPhone className="text-indigo-600 text-lg" />
                                    <span>+880 1XXX-XXXXXX</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <FiMail className="text-indigo-600 text-lg" />
                                    <span>hello@skinshaj.com</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Copyright */}
                    <div className="pt-10 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
                            © 2026 Skin Shaj BD. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default FooterSection;