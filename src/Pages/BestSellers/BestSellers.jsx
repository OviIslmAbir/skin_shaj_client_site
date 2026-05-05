import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiEye, FiZap } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const BestSellers = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch('https://skin-shaj-server.vercel.app/products?tag=bestseller')
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <main className="min-h-screen bg-[#FDFDFD] pt-24 pb-20">
            <div className="max-w-[1700px] mx-auto px-6 mb-12">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter uppercase">
                    🔥 BEST <span className="text-orange-500">SELLERS</span>
                </h1>
                <p className="text-slate-500">Our most loved products by the community</p>
            </div>

            <section className="max-w-[1700px] mx-auto px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                    {products.map((product) => (
                        <div key={product._id} className="group bg-white rounded-[2rem] p-4 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500">
                             <div className="relative aspect-square overflow-hidden rounded-[1.8rem] bg-slate-50">
                                <div className="absolute top-4 left-4 z-10 bg-orange-500 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                                    <FiZap /> Popular
                                </div>
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <Link to={`/product/${product._id}`} className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/20 backdrop-blur-[2px] transition-all">
                                    <button className="bg-white px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2"><FiEye /> View Details</button>
                                </Link>
                             </div>
                             <div className="pt-6 text-center">
                                <h3 className="font-bold text-slate-900 truncate">{product.name}</h3>
                                <div className="flex items-center justify-center gap-2 mt-2">
                                    <p className="text-xl font-black text-slate-950">
                                        {product.discount > 0
                                            ? Math.round(product.price - (product.price * product.discount / 100))
                                            : product.price} TK
                                    </p>
                                    {product.discount > 0 && (
                                        <p className="text-sm text-slate-400 line-through font-medium">
                                            {product.price} TK
                                        </p>
                                    )}
                                </div>
                             </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default BestSellers;