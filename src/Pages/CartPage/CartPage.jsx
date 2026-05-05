import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiMinus, FiPlus, FiArrowRight, FiShoppingBag, FiTruck } from 'react-icons/fi';
import toast from 'react-hot-toast';

const CartPage = () => {
    const [cart, setCart] = useState([]);
    const [deliveryCharge, setDeliveryCharge] = useState(60); // Default Inside Dhaka
    const navigate = useNavigate();


    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
        setCart(savedCart);
    }, []);

    // Quantity update logic
    const updateQuantity = (id, newQty) => {
        if (newQty < 1) return;
        const updatedCart = cart.map(item => 
            item.productId === id ? { ...item, quantity: newQty } : item
        );
        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
        window.dispatchEvent(new Event('cartUpdate'));
    };

    // Remove item logic
    const removeItem = (id) => {
        const filteredCart = cart.filter(item => item.productId !== id);
        setCart(filteredCart);
        localStorage.setItem('cart', JSON.stringify(filteredCart));
        window.dispatchEvent(new Event('cartUpdate'));
        toast.error("Item removed from cart");
    };

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const total = subtotal + (cart.length > 0 ? deliveryCharge : 0);


    const handleCheckout = () => {
        if (cart.length === 0) {
            toast.error("Your cart is empty!");
            return;
        }

        navigate('/checkout', { 
            state: { 
                cart, 
                deliveryCharge, 
                total 
            } 
        });
    };

    if (cart.length === 0) {
        return (
            <div className="h-screen flex flex-col items-center justify-center bg-white space-y-6">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="p-8 bg-slate-50 rounded-full">
                    <FiShoppingBag size={80} className="text-slate-200" />
                </motion.div>
                <h2 className="text-3xl font-black text-slate-800">Your cart is empty</h2>
                <button 
                    onClick={() => navigate('/allProducts')}
                    className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black hover:bg-indigo-700 transition-all"
                >
                    START SHOPPING
                </button>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50/50 pt-32 pb-20 px-6">
            <div className="max-w-[1400px] mx-auto">
                <header className="mb-12">
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">
                        YOUR BAG <span className="text-indigo-600">({cart.length})</span>
                    </h1>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    
                    {/* Cart Items List */}
                    <div className="lg:col-span-2 space-y-6">
                        <AnimatePresence>
                            {cart.map((item) => (
                                <motion.div 
                                    key={item.productId}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -100 }}
                                    className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-6"
                                >
                                    <div className="w-32 h-32 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>

                                    <div className="flex-1 space-y-2">
                                        <h3 className="text-xl font-black text-slate-900 leading-tight">{item.name}</h3>
                                        <p className="text-lg font-bold text-slate-600">{item.price} TK</p>
                                        
                                        <div className="flex items-center gap-4 pt-2">
                                            <div className="flex items-center bg-slate-50 rounded-xl border border-slate-100 p-1">
                                                <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center font-bold text-slate-500 hover:text-indigo-600"><FiMinus/></button>
                                                <span className="w-10 text-center font-black text-slate-900">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center font-bold text-slate-500 hover:text-indigo-600"><FiPlus/></button>
                                            </div>
                                            <button onClick={() => removeItem(item.productId)} className="text-rose-400 hover:text-rose-600 transition-colors">
                                                <FiTrash2 size={20} />
                                            </button>
                                        </div>
                                    </div>
                                    
                                    <div className="hidden md:block text-right">
                                        <p className="text-xl font-black text-slate-950">{(item.price * item.quantity).toFixed(2)} TK</p>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl sticky top-32">
                            <h2 className="text-2xl font-black mb-8 border-b border-white/10 pb-6">ORDER SUMMARY</h2>
                            
                            <div className="space-y-6 mb-8">
                                <div className="bg-white/5 p-5 rounded-2xl space-y-4 border border-white/10">
                                    <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-widest mb-2">
                                        <FiTruck /> Shipping Area
                                    </div>
                                    
                                    <label className="flex items-center justify-between cursor-pointer group">
                                        <div className="flex items-center gap-3">
                                            <input 
                                                type="radio" 
                                                name="delivery" 
                                                className="w-4 h-4 accent-indigo-500" 
                                                checked={deliveryCharge === 60}
                                                onChange={() => setDeliveryCharge(60)}
                                            />
                                            <span className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors">Inside Dhaka</span>
                                        </div>
                                        <span className="text-sm font-black text-white">60.00 TK</span>
                                    </label>

                                    <label className="flex items-center justify-between cursor-pointer group">
                                        <div className="flex items-center gap-3">
                                            <input 
                                                type="radio" 
                                                name="delivery" 
                                                className="w-4 h-4 accent-indigo-500" 
                                                checked={deliveryCharge === 120}
                                                onChange={() => setDeliveryCharge(120)}
                                            />
                                            <span className="text-sm font-bold text-slate-300 group-hover:text-white transition-colors">Outside Dhaka</span>
                                        </div>
                                        <span className="text-sm font-black text-white">120.00 TK</span>
                                    </label>
                                </div>

                                <div className="flex justify-between text-slate-400 font-bold">
                                    <span>Subtotal</span>
                                    <span className="text-white">{subtotal.toFixed(2)}TK</span>
                                </div>
                                <div className="flex justify-between text-slate-400 font-bold">
                                    <span>Shipping Charge</span>
                                    <span className="text-white">{deliveryCharge.toFixed(2)}TK</span>
                                </div>
                                <div className="h-px bg-white/10 my-6"></div>
                                <div className="flex justify-between text-2xl font-black">
                                    <span>Total</span>
                                    <span className="text-indigo-400">{total.toFixed(2)}TK</span>
                                </div>
                            </div>

                            {/* Button handleCheckout */}
                            <button 
                                onClick={handleCheckout}
                                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white h-[70px] rounded-2xl font-black flex items-center justify-center gap-3 transition-all shadow-xl active:scale-95"
                            >
                                CHECKOUT NOW <FiArrowRight size={20} />
                            </button>
                            
                            <p className="text-center text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-6">
                                Secure Payment Guaranteed
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    );
};

export default CartPage;
