import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiMapPin, FiPhone, FiChevronLeft, FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import toast, { Toaster } from 'react-hot-toast';

const CheckoutPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { cart = [], deliveryCharge = 60, total = 0 } = location.state || {};

    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        address: '',
        city: 'Dhaka',
        paymentMethod: 'COD'
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };
const [isSubmitting, setIsSubmitting] = useState(false);

const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.phone || !formData.address) {
        toast.error("Please fill all the required fields");
        return;
    }

    setIsSubmitting(true); 

    const orderData = { 
        ...formData, 
        items: cart, 
        total, 
        deliveryCharge,
        orderDate: new Date().toISOString(),
        status: 'Pending'
    };

    try {
        const response = await fetch('https://skin-shaj-server.vercel.app/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });

        const data = await response.json();

        if (data.insertedId) {
            localStorage.removeItem('cart');
            window.dispatchEvent(new Event('cartUpdate'));
            toast.success("Order Placed Successfully!");

            setTimeout(() => {
                navigate('/', { replace: true }); 
            }, 1500);
        }
    } catch (error) {
        toast.error("Something went wrong!");
    } finally {
        setIsSubmitting(false); 
    }
};

    return (
        <main className="min-h-screen bg-[#F8FAFC] pt-32 pb-20 px-6">
            {/* React Hot Toast Container */}
            <Toaster />

            <div className="max-w-[1200px] mx-auto">
                <div className="mb-10">
                    <button 
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold transition-colors mb-4"
                    >
                        <FiChevronLeft /> Back to Cart
                    </button>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">
                        Finalize <span className="text-indigo-600">Order</span>
                    </h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Side: Form */}
                    <div className="lg:col-span-7">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100"
                        >
                            <h2 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
                                <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm">1</span>
                                SHIPPING INFORMATION
                            </h2>

                            <form className="space-y-6" onSubmit={handlePlaceOrder}>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                                    <div className="relative">
                                        <FiUser className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input 
                                            type="text"
                                            name="fullName"
                                            required
                                            placeholder="Enter your full name"
                                            value={formData.fullName}
                                            onChange={handleInputChange}
                                            className="w-full h-14 bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-6 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-bold text-slate-900"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Phone Number</label>
                                    <div className="relative">
                                        <FiPhone className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input 
                                            type="tel"
                                            name="phone"
                                            required
                                            placeholder="01XXXXXXXXX"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            className="w-full h-14 bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-6 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-bold text-slate-900"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Shipping Address</label>
                                    <div className="relative">
                                        <FiMapPin className="absolute left-5 top-6 text-slate-400" />
                                        <textarea 
                                            name="address"
                                            required
                                            rows="3"
                                            placeholder="House no, Road no, Area..."
                                            value={formData.address}
                                            onChange={handleInputChange}
                                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-12 pr-6 py-4 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-bold text-slate-900 resize-none"
                                        ></textarea>
                                    </div>
                                </div>

                                <h2 className="text-xl font-black text-slate-900 mt-12 mb-8 flex items-center gap-3 pt-6">
                                    <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm">2</span>
                                    PAYMENT METHOD
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div 
                                        className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${formData.paymentMethod === 'COD' ? 'border-indigo-600 bg-indigo-50/30' : 'border-slate-100 bg-slate-50'}`}
                                        onClick={() => setFormData({...formData, paymentMethod: 'COD'})}
                                    >
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="font-black text-slate-900">Cash on Delivery</span>
                                            {formData.paymentMethod === 'COD' && <FiCheckCircle className="text-indigo-600" />}
                                        </div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-tight">Pay when you receive</p>
                                    </div>
                                    <div className="p-6 rounded-2xl border-2 border-slate-100 bg-slate-50 opacity-50 cursor-not-allowed relative overflow-hidden group">
                                        <span className="font-black text-slate-900">Online Payment</span>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-tight">Coming Soon</p>
                                    </div>
                                </div>
                            </form>
                        </motion.div>
                    </div>

                    {/* Right Side: Order Summary */}
                    <div className="lg:col-span-5">
                        <div className="sticky top-32 space-y-6">
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl"
                            >
                                <h2 className="text-2xl font-black mb-6 border-b border-white/10 pb-4 uppercase tracking-tighter">Your Items</h2>
                                
                                <div className="space-y-4 mb-8 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                                    {cart.length > 0 ? cart.map((item, index) => (
                                        <div key={index} className="flex justify-between items-center gap-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-white/10 flex-shrink-0 overflow-hidden">
                                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-xs font-bold line-clamp-1">{item.name}</span>
                                                    <span className="text-[10px] text-slate-400">Qty: {item.quantity}</span>
                                                </div>
                                            </div>
                                            <span className="text-xs font-black text-indigo-400">{(item.price * item.quantity).toFixed(2)}TK</span>
                                        </div>
                                    )) : <p className="text-xs text-slate-500 italic">No items in cart</p>}
                                </div>
                                
                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-slate-400 font-bold uppercase text-xs tracking-widest">
                                        <span>Items Total</span>
                                        <span className="text-white">{(total - deliveryCharge).toFixed(2)}TK</span>
                                    </div>
                                    <div className="flex justify-between text-slate-400 font-bold uppercase text-xs tracking-widest">
                                        <span>Shipping</span>
                                        <span className="text-white">{deliveryCharge.toFixed(2)}TK</span>
                                    </div>
                                    <div className="h-px bg-white/10 my-6"></div>
                                    <div className="flex justify-between text-3xl font-black tracking-tighter">
                                        <span>TOTAL</span>
                                        <span className="text-indigo-400">{total.toFixed(2)}TK</span>
                                    </div>
                                </div>

                                    <button 
                                        disabled={isSubmitting || cart.length === 0}
                                        onClick={handlePlaceOrder}
                                        className={`w-full h-20 rounded-2xl font-black flex items-center justify-center gap-3 transition-all shadow-xl active:scale-95 group ${
                                            isSubmitting ? 'bg-slate-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                                        }`}
                                    >
                                        {isSubmitting ? "PROCESSING..." : "CONFIRM ORDER"}
                                        {!isSubmitting && <FiArrowRight className="group-hover:translate-x-2 transition-transform" size={22} />}
                                    </button>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default CheckoutPage;