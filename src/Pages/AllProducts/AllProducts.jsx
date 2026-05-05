import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSliders, FiCheck, FiEye } from 'react-icons/fi';
import { Link, useSearchParams } from 'react-router-dom';

const AllProducts = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [hoveredIndex, setHoveredIndex] = useState(null);
    
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [sortOrder, setSortOrder] = useState('Default');
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('search'); 

    useEffect(() => {
        const url = searchQuery 
            ? `https://skin-shaj-server.vercel.app/products?search=${searchQuery}` 
            : 'https://skin-shaj-server.vercel.app/products';

        fetch(url)
            .then(res => res.json())
            .then(data => {
                setProducts(data);
                setFilteredProducts(data);
            })
            .catch(err => console.error("Error fetching products:", err));
    }, [searchQuery]); 

    useEffect(() => {
        let result = [...products];

        if (selectedCategory !== 'All') {
            result = result.filter(p => p.category?.toLowerCase() === selectedCategory.toLowerCase());
        }

        if (sortOrder === 'Low to High') {
            result.sort((a, b) => {
                const priceA = a.discount > 0 ? a.price - (a.price * a.discount / 100) : a.price;
                const priceB = b.discount > 0 ? b.price - (b.price * b.discount / 100) : b.price;
                return priceA - priceB;
            });
        } else if (sortOrder === 'High to Low') {
            result.sort((a, b) => {
                const priceA = a.discount > 0 ? a.price - (a.price * a.discount / 100) : a.price;
                const priceB = b.discount > 0 ? b.price - (b.price * b.discount / 100) : b.price;
                return priceB - priceA;
            });
        }

        setFilteredProducts(result);
    }, [selectedCategory, sortOrder, products]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
    };

    return (
        <main className="min-h-screen bg-[#FDFDFD] pt-24 pb-20">
            <div className="bg-white/80 backdrop-blur-xl sticky top-20 z-30 border-b border-slate-100 mb-12">
                <div className="max-w-[1700px] mx-auto px-6 py-5 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-black text-slate-950 tracking-tighter uppercase">
                            SKIN<span className="text-indigo-600">SHAJ</span> / LIBRARY
                        </h1>
                        <p className="text-sm text-slate-500 font-medium">
                            {searchQuery ? `Search results for "${searchQuery}"` : "Our Premium Collection"} ({filteredProducts.length} items)
                        </p>
                    </div>

                    <div className="relative">
                        <button 
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl font-bold text-sm transition-all duration-300 ${isFilterOpen ? 'bg-indigo-600 text-white shadow-indigo-200' : 'bg-slate-900 text-white shadow-slate-200'} shadow-lg`}
                        >
                            <FiSliders size={18} />
                            Refine
                        </button>

                        <AnimatePresence>
                            {isFilterOpen && (
                                <motion.div 
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute right-0 mt-4 w-72 bg-white rounded-[2rem] shadow-2xl border border-slate-100 p-6 z-50"
                                >
                                    <div className="space-y-6">
                                        <div>
                                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Category</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {['All', 'Serum', 'Cleanser', 'Cream'].map(cat => (
                                                    <button 
                                                        key={cat}
                                                        onClick={() => setSelectedCategory(cat)}
                                                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${selectedCategory === cat ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
                                                    >
                                                        {cat}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Sort By</h4>
                                            <div className="space-y-2">
                                                {['Default', 'Low to High', 'High to Low'].map(order => (
                                                    <button 
                                                        key={order}
                                                        onClick={() => {
                                                            setSortOrder(order);
                                                            setIsFilterOpen(false); 
                                                        }}
                                                        className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 rounded-xl text-xs font-bold text-slate-700 hover:bg-indigo-50 transition-colors"
                                                    >
                                                        {order}
                                                        {sortOrder === order && <FiCheck className="text-indigo-600" />}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <section className="max-w-[1700px] mx-auto px-6">
                {filteredProducts.length > 0 ? (
                    <motion.div 
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8"
                    >
                        <AnimatePresence mode='popLayout'>
                            {filteredProducts.map((product, index) => (
                                <motion.div
                                    key={product._id}
                                    layout
                                    variants={itemVariants}
                                    onHoverStart={() => setHoveredIndex(index)}
                                    onHoverEnd={() => setHoveredIndex(null)}
                                    className="group relative"
                                >
                                    <div className="bg-white rounded-[2rem] p-4 border border-slate-100 shadow-[0_15px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_60px_rgba(79,70,229,0.08)] transition-all duration-500 hover:-translate-y-2">
                                        <div className="relative aspect-square overflow-hidden rounded-[1.8rem] bg-slate-50 border border-slate-100">
                                            <img 
                                                src={product.image} 
                                                alt={product.name} 
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            <AnimatePresence>
                                                {hoveredIndex === index && (
                                                    <motion.div 
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        exit={{ opacity: 0 }}
                                                        className="absolute inset-0 bg-black/20 backdrop-blur-[2px] flex items-center justify-center"
                                                    >
                                                        <Link to={`/product/${product._id}`}>
                                                            <button className="flex items-center gap-2 px-6 py-3 bg-white text-slate-900 rounded-full shadow-2xl hover:bg-indigo-600 hover:text-white transition-all font-bold text-sm">
                                                                <FiEye size={18} />
                                                                View Details
                                                            </button>
                                                        </Link>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>

                                        <div className="pt-6 pb-2 text-center">
                                            <Link to={`/product/${product._id}`}>
                                                <h3 className="text-lg font-bold text-slate-900 truncate group-hover:text-indigo-600 transition-colors">
                                                    {product.name}
                                                </h3>
                                            </Link>
                                            <div className="flex items-center justify-center gap-2 mt-3">
                                                <span className="text-2xl font-black text-slate-950">
                                                    {product.discount > 0
                                                        ? Math.round(product.price - (product.price * product.discount / 100))
                                                        : product.price} TK
                                                </span>
                                                {product.discount > 0 && (
                                                    <span className="text-slate-400 line-through text-sm font-medium">
                                                        {product.price} TK
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-32 space-y-4">
                        <div className="p-10 bg-slate-50 rounded-full">
                           <FiSliders className="text-6xl text-slate-200" />
                        </div>
                        <h2 className="text-2xl font-black text-slate-800">No products found</h2>
                        <p className="text-slate-500">We couldn't find anything matching your search.</p>
                        <Link to="/allProducts" className="text-indigo-600 font-bold hover:underline">
                            View All Products
                        </Link>
                    </div>
                )}
            </section>
        </main>
    );
};

export default AllProducts;