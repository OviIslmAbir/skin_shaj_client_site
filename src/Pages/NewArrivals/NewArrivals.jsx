import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiEye } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const NewArrivals = () => {
    const [products, setProducts] = useState([]);
    const [hoveredIndex, setHoveredIndex] = useState(null);

    useEffect(() => {
        fetch('https://skin-shaj-server.vercel.app/products?tag=newArrival')
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <main className="min-h-screen bg-[#FDFDFD] pt-24 pb-20">
            <div className="max-w-[1700px] mx-auto px-6 mb-12">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter uppercase">
                    ✨ NEW <span className="text-indigo-600">ARRIVALS</span>
                </h1>
                <p className="text-slate-500">Explore our latest additions to the collection</p>
            </div>

            <section className="max-w-[1700px] mx-auto px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                    {products.map((product, index) => (
                        <div key={product._id} className="group bg-white rounded-[2rem] p-4 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500">
                             <div className="relative aspect-square overflow-hidden rounded-[1.8rem] bg-slate-50">
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <Link to={`/product/${product._id}`} className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/20 backdrop-blur-[2px] transition-all">
                                    <button className="bg-white px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2"><FiEye /> View Details</button>
                                </Link>
                             </div>
                             <div className="pt-6 text-center">
                                <h3 className="font-bold text-slate-900 truncate">{product.name}</h3>
                                <p className="text-xl font-black text-indigo-600 mt-2">{product.discount_price || product.price} TK</p>
                             </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default NewArrivals;