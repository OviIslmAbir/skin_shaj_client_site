import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiPlus, FiStar } from 'react-icons/fi';
import toast from 'react-hot-toast'; 

const HomeProducts = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch('https://skin-shaj-server.vercel.app/products')
            .then(res => res.json())
            .then(data => setProducts(data));
    }, []);

    const handleAddToCart = (product) => {
        const discountedPrice = product.discount > 0
            ? Math.round(product.price - (product.price * product.discount / 100))
            : product.price;

        const cartItem = {
            productId: product._id,
            name: product.name,
            price: discountedPrice,
            image: product.image,
            quantity: 1, 
            brand: product.brand,
            category: product.category,
            rating: product.rating
        };

        const existingCart = JSON.parse(localStorage.getItem('cart')) || [];
        const isExist = existingCart.find(item => item.productId === product._id);

        let newCart;
        if (isExist) {
            newCart = existingCart.map(item =>
                item.productId === product._id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );
        } else {
            newCart = [...existingCart, cartItem];
        }

        localStorage.setItem('cart', JSON.stringify(newCart));
        window.dispatchEvent(new Event('cartUpdate'));
        toast.success(`${product.name} added to cart!`);
    };

    return (
        <section className="py-20 bg-[#F3F4F6] relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                
                <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-4">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter">
                            SKIN<span className="text-indigo-600">SHAJ</span> <span className="font-light text-slate-400">/ LAB</span>
                        </h2>
                        <p className="text-slate-500 font-medium mt-1">Next-gen formulas for your ultimate glow.</p>
                    </div>
                    <Link to="/allProducts">
                        <button className="flex items-center gap-2 bg-white text-slate-900 font-bold px-8 py-3 rounded-2xl shadow-sm hover:bg-indigo-600 hover:text-white transition-all duration-300 border border-slate-200">
                            Explore All <FiArrowRight />
                        </button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {Array.isArray(products) && products.length > 0 ? (
                        products.slice(0, 6).map((product, index) => (
                            <motion.div
                                key={product._id}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="group relative bg-white rounded-[2.5rem] p-5 flex flex-col sm:flex-row items-center gap-8 border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_rgba(79,70,229,0.1)] transition-all duration-500"
                            >
                                <Link to={`/product/${product._id}`} className="w-full sm:w-56 h-56 shrink-0">
                                    <div className="relative w-full h-full overflow-hidden rounded-[2rem] bg-slate-50">
                                        <img 
                                            src={product.image} 
                                            alt={product.name} 
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute top-3 left-3 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1">
                                            <FiStar className="text-yellow-500 fill-yellow-500" size={10} />
                                            <span className="text-[10px] font-black text-slate-800">{product.rating}</span>
                                        </div>
                                    </div>
                                </Link>

                                <div className="flex-1 w-full">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">
                                            {product.category || "Organic"}
                                        </span>
                                    </div>

                                    <Link to={`/product/${product._id}`}>
                                        <h3 className="text-2xl font-black text-slate-900 leading-tight mb-4 group-hover:text-indigo-600 transition-colors cursor-pointer">
                                            {product.name}
                                        </h3>
                                    </Link>

                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="text-3xl font-black text-slate-900">
                                            {product.discount > 0
                                                ? Math.round(product.price - (product.price * product.discount / 100))
                                                : product.price} TK
                                        </div>
                                        {product.discount > 0 && (
                                            <span className="text-slate-400 line-through text-sm font-bold">
                                                {product.price} TK
                                            </span>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <motion.button 
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => handleAddToCart(product)}
                                            className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-slate-900 transition-all flex items-center justify-center gap-2"
                                        >
                                            Add to Cart <FiPlus />
                                        </motion.button>
                                        
                                        <Link to={`/product/${product._id}`}>
                                            <button className="p-4 rounded-2xl bg-slate-50 text-slate-400 hover:bg-indigo-600 hover:text-white transition-all">
                                                <FiArrowRight size={20} />
                                            </button>
                                        </Link>
                                    </div>
                                </div>

                                <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-1 h-12 bg-indigo-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </motion.div>
                        ))
                    ) : (

                        <div className="col-span-full text-center py-20 text-slate-500">
                            Loading products...
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default HomeProducts;