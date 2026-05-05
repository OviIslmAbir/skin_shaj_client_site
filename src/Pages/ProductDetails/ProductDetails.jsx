import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart, FiArrowLeft, FiShield, FiTruck, FiRefreshCw } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import toast from 'react-hot-toast';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [isWishlisted, setIsWishlisted] = useState(false); 

    useEffect(() => {
        window.scrollTo(0, 0);
        setLoading(true);
        
        fetch(`https://skin-shaj-server.vercel.app/products/${id}`)
            .then(res => res.json())
            .then(data => {
                setProduct(data);
                setLoading(false);
                
                const existingWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
                const inWishlist = existingWishlist.some(item => item._id === data._id);
                setIsWishlisted(inWishlist);
            })
            .catch(err => {
                console.error("Fetch error:", err);
                toast.error("Product load hote somossya hoyeche!");
                setLoading(false);
            });
    }, [id]);

    const showToast = (message, type = "success") => {
        toast[type](message, {
            style: {
                borderRadius: '20px',
                background: '#1e293b',
                color: '#fff',
                padding: '16px 24px',
                fontSize: '14px',
                fontWeight: 'bold',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            },
            iconTheme: {
                primary: type === "success" ? '#6366f1' : '#f43f5e',
                secondary: '#fff',
            },
        });
    };

    const handleAddToCart = () => {
        const discountedPrice = product.discount > 0
            ? Math.round(product.price - (product.price * product.discount / 100))
            : product.price;

        const cartItem = {
            productId: product._id,
            name: product.name,
            price: discountedPrice,
            image: product.image,
            quantity: quantity,
            brand: product.brand,
            category: product.category
        };

        const existingCart = JSON.parse(localStorage.getItem('cart')) || [];
        const isExist = existingCart.find(item => item.productId === product._id);

        if (isExist) {
            isExist.quantity += quantity;
            const remaining = existingCart.filter(item => item.productId !== product._id);
            localStorage.setItem('cart', JSON.stringify([...remaining, isExist]));
        } else {
            localStorage.setItem('cart', JSON.stringify([...existingCart, cartItem]));
        }

        window.dispatchEvent(new Event('cartUpdate'));
        showToast(`${product.name} added to cart!`);
    };

    if (loading) {
        return (
            <div className="h-screen flex flex-col items-center justify-center bg-white">
                <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
                <h2 className="text-2xl font-black text-slate-800 animate-pulse">LOADING LUXURY...</h2>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="h-screen flex flex-col items-center justify-center">
                <h1 className="text-4xl font-black text-slate-300">PRODUCT NOT FOUND!</h1>
                <button onClick={() => navigate('/allProducts')} className="mt-4 text-indigo-600 font-bold underline">Go Back</button>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-white pt-28 pb-20">
            <div className="max-w-[1400px] mx-auto px-6">
                
                <button 
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors font-bold mb-8 group"
                >
                    <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" /> BACK TO SHOP
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:sticky lg:top-32"
                    >
                        <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-slate-50 border border-slate-100 shadow-2xl group">
                            <img 
                                src={product.image} 
                                alt={product.name} 
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                            />
                            <div className="absolute top-8 left-8">
                                <span className="bg-white/90 backdrop-blur-md px-5 py-2 rounded-full text-xs font-black text-indigo-600 uppercase tracking-widest shadow-lg">
                                    {product.category || "Premium Collection"}
                                </span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-8"
                    >
                        <div className="space-y-4">
                            <p className="text-xs font-black text-indigo-500 uppercase tracking-[0.4em]">
                                {product.brand || "SkinShaj Official"}
                            </p>
                            <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.1] tracking-tighter">
                                {product.name}
                            </h1>
                            
                            <div className="flex items-center gap-6 pt-2">
                                <span className="text-4xl font-black text-slate-950">
                                    {product.discount > 0
                                        ? Math.round(product.price - (product.price * product.discount / 100))
                                        : product.price} TK
                                </span>
                                {product.discount > 0 && (
                                    <span className="text-xl text-slate-400 line-through font-bold">
                                        {product.price} TK
                                    </span>
                                )}
                            </div>
                        </div>

                        <p className="text-lg text-slate-500 leading-relaxed font-medium max-w-xl">
                            {product.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-6 pt-4">
                            <div className="flex items-center bg-slate-100 rounded-2xl p-1 border border-slate-200">
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-12 h-12 flex items-center justify-center text-xl font-bold text-slate-600 hover:bg-white rounded-xl transition-all">-</button>
                                <span className="w-12 text-center font-black text-slate-900">{quantity}</span>
                                <button onClick={() => setQuantity(quantity + 1)} className="w-12 h-12 flex items-center justify-center text-xl font-bold text-slate-600 hover:bg-white rounded-xl transition-all">+</button>
                            </div>
                            
                            <button 
                                onClick={handleAddToCart}
                                className="flex-1 min-w-[200px] bg-indigo-600 text-white h-[64px] rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-indigo-700 transition-all shadow-xl active:scale-95"
                            >
                                <FiShoppingCart size={20} /> ADD TO CART
                            </button>
                        </div>

                        <div className="grid grid-cols-3 gap-4 pt-10 border-t border-slate-100">
                            {[
                                {icon: <FiShield/>, label: "Verified"},
                                {icon: <FiTruck/>, label: "Free Shipping"},
                                {icon: <FiRefreshCw/>, label: "7 Days Return"}
                            ].map((item, idx) => (
                                <div key={idx} className="flex flex-col items-center gap-2">
                                    <div className="text-indigo-600 text-2xl">{item.icon}</div>
                                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-tighter">{item.label}</span>
                                </div>
                            ))}
                        </div>

                        <div className="pt-10 border-t border-slate-100">
                            <div className="inline-block border-b-2 border-indigo-600 pb-2 mb-6">
                                <span className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">
                                    Usage Instructions
                                </span>
                            </div>
                            
                            <motion.div 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-slate-500 text-sm leading-relaxed bg-slate-50 p-6 rounded-3xl border border-slate-100"
                            >
                                {product.usage || "Gently apply on clean skin before bed for best results."}
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
};

export default ProductDetails;