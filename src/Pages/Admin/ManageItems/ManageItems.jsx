import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTrashAlt, FaEdit, FaSearch, FaCircle, FaTimes, FaSave } from 'react-icons/fa';
import toast from 'react-hot-toast';

const ManageProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [uploading, setUploading] = useState(false); 
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [livePrice, setLivePrice] = useState(null);
    const [liveDiscount, setLiveDiscount] = useState(null);

    const fetchProducts = async () => {
        try {
            const res = await fetch('https://skin-shaj-server.vercel.app/products');
            const data = await res.json();
            setProducts(data);
        } catch (error) {
            toast.error("Grid Connection Failed!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to terminate this data node?")) return;
        try {
            const res = await fetch(`https://skin-shaj-server.vercel.app/products/${id}`, { method: 'DELETE' });
            if (res.ok) {
                toast.success("Product Purged Successfully");
                setProducts(products.filter(p => p._id !== id));
            }
        } catch (error) {
            toast.error("De-materialization Failed!");
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setUploading(true);
        const form = e.target;

        try {
            const updatedData = {
                name: form.name.value,
                brand: form.brand.value,
                price: parseFloat(form.price.value),
                discount: parseFloat(form.discount.value || 0),
                in_stock: form.in_stock.value === "true",
                image: editingProduct.image
            };

            const res = await fetch(`https://skin-shaj-server.vercel.app/products/${editingProduct._id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedData)
            });

            if (!res.ok) {
                const errorText = await res.text();
                console.error("Server Error:", errorText);
                toast.error(`Error ${res.status}: Update failed!`);
                return;
            }

            await res.json();

            setProducts(products.map(p =>
                p._id === editingProduct._id ? { ...p, ...updatedData } : p
            ));
            setIsUpdateModalOpen(false);
            toast.success("Product Updated Successfully!");

        } catch (error) {
            console.error("Network Error:", error);
            toast.error("Update Failed! Check Console.");
        } finally {
            setUploading(false);
        }
    };

    const filteredProducts = products.filter(p => 
        p.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.price?.toString().includes(searchTerm)
    );

    return (
        <div className="max-w-6xl mx-auto px-4 py-10 relative">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter italic">Inventory Control</h2>
                    <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-[4px]">Manage Nexus Assets v4.0</p>
                </div>
                <div className="relative group w-full md:w-96">
                    <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-500 transition-colors" />
                    <input 
                        type="text"
                        placeholder="Search assets..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-white focus:outline-none focus:border-emerald-500/40 transition-all text-sm backdrop-blur-md"
                    />
                </div>
            </div>

            <div className="relative overflow-hidden bg-white/[0.02] border border-white/5 rounded-[32px] backdrop-blur-xl shadow-2xl">
                <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/[0.02]">
                                <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Visual</th>
                                <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Product Intelligence</th>
                                <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Metrics</th>
                                <th className="p-6 text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">Protocol</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            <AnimatePresence mode='popLayout'>
                                {filteredProducts.map((product) => (
                                    <motion.tr key={product._id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="group hover:bg-emerald-500/[0.02] transition-colors">
                                        <td className="p-6">
                                            <img src={product.image} alt="" className="w-16 h-16 rounded-2xl border border-white/10 object-cover" />
                                        </td>
                                        <td className="p-6">
                                            <h4 className="text-white font-bold text-sm tracking-tight">{product.name}</h4>
                                            <span className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{product.brand}</span>
                                        </td>
                                        <td className="p-6">
                                            {product.discount > 0 ? (
                                                <div>
                                                    <div className="text-emerald-400 font-black text-sm">
                                                        ৳{Math.round(product.price - (product.price * product.discount / 100))}
                                                    </div>
                                                    <div className="text-[10px] text-slate-500 line-through italic">৳{product.price}</div>
                                                </div>
                                            ) : (
                                                <div className="text-emerald-400 font-black text-sm">৳{product.price}</div>
                                            )}
                                            <div className={`flex items-center gap-2 text-[8px] font-black uppercase mt-1 ${product.in_stock ? 'text-emerald-500' : 'text-rose-500'}`}>
                                                <FaCircle className="animate-pulse" /> {product.in_stock ? 'In Stock' : 'Out of Stock'}
                                            </div>
                                        </td>
                                        <td className="p-6">
                                            <div className="flex justify-center gap-3">
                                                <button onClick={() => { setEditingProduct(product); setLivePrice(product.price); setLiveDiscount(product.discount || 0); setIsUpdateModalOpen(true); }} className="p-3 bg-white/5 hover:bg-emerald-500 hover:text-black rounded-xl text-emerald-500 transition-all shadow-lg">
                                                    <FaEdit size={14} />
                                                </button>
                                                <button onClick={() => handleDelete(product._id)} className="p-3 bg-white/5 hover:bg-rose-500 hover:text-white rounded-xl text-rose-500 transition-all">
                                                    <FaTrashAlt size={14} />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>

                <div className="md:hidden grid grid-cols-1 gap-4 p-4">
                    <AnimatePresence mode='popLayout'>
                        {filteredProducts.map((product) => (
                            <motion.div 
                                key={product._id}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-white/[0.03] border border-white/10 rounded-3xl p-5 flex flex-col gap-4"
                            >
                                <div className="flex gap-4 items-center">
                                    <img src={product.image} alt="" className="w-20 h-20 rounded-2xl border border-white/10 object-cover" />
                                    <div className="flex-1">
                                        <h4 className="text-white font-bold text-base leading-tight">{product.name}</h4>
                                        <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">{product.brand}</p>
                                        <div className={`flex items-center gap-2 text-[9px] font-black uppercase mt-2 ${product.in_stock ? 'text-emerald-500' : 'text-rose-500'}`}>
                                            <FaCircle className="animate-pulse" size={8} /> {product.in_stock ? 'Active' : 'Offline'}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between border-t border-white/5 pt-4">
                                    <div>
                                        <span className="text-[10px] text-slate-500 uppercase font-black block">Price Status</span>
                                        {product.discount > 0 ? (
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-emerald-400 font-black text-lg">৳{Math.round(product.price - (product.price * product.discount / 100))}</span>
                                                <span className="text-[10px] text-slate-500 line-through">৳{product.price}</span>
                                            </div>
                                        ) : (
                                            <span className="text-emerald-400 font-black text-lg">৳{product.price}</span>
                                        )}
                                    </div>

                                    <div className="flex gap-2">
                                        <button 
                                            onClick={() => { setEditingProduct(product); setLivePrice(product.price); setLiveDiscount(product.discount || 0); setIsUpdateModalOpen(true); }} 
                                            className="p-4 bg-emerald-500/10 text-emerald-500 rounded-2xl active:scale-90 transition-transform"
                                        >
                                            <FaEdit size={16} />
                                        </button>
                                        <button 
                                            onClick={() => handleDelete(product._id)} 
                                            className="p-4 bg-rose-500/10 text-rose-500 rounded-2xl active:scale-90 transition-transform"
                                        >
                                            <FaTrashAlt size={16} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            <AnimatePresence>
                {isUpdateModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsUpdateModalOpen(false)} className="absolute inset-0 bg-[#03040a]/80 backdrop-blur-sm" />
                        <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} className="relative w-full max-w-lg bg-[#0a0b14] border border-white/10 rounded-[32px] p-8 shadow-2xl">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">Modify Asset</h3>
                                <button onClick={() => setIsUpdateModalOpen(false)} className="text-slate-500 hover:text-white transition-colors">
                                    <FaTimes />
                                </button>
                            </div>

                            <form onSubmit={handleUpdate} className="space-y-6">
                                <div>
                                    <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-2 block">Product Identity</label>
                                    <input name="name" defaultValue={editingProduct?.name} required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-2 block">Brand</label>
                                        <input name="brand" defaultValue={editingProduct?.brand} required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none" />
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-2 block">Price (৳)</label>
                                        <input
                                            name="price"
                                            type="number"
                                            step="0.01"
                                            defaultValue={editingProduct?.price}
                                            required
                                            onChange={(e) => setLivePrice(parseFloat(e.target.value) || 0)}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-2 block">Discount (%)</label>
                                        <input
                                            name="discount"
                                            type="number"
                                            step="0.1"
                                            min="0"
                                            max="100"
                                            defaultValue={editingProduct?.discount || 0}
                                            onChange={(e) => setLiveDiscount(parseFloat(e.target.value) || 0)}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-2 block">Stock Status</label>
                                        <select name="in_stock" defaultValue={editingProduct?.in_stock ? "true" : "false"} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none">
                                            <option value="true" className="bg-[#0a0b14]">Active In Grid</option>
                                            <option value="false" className="bg-[#0a0b14]">Offline</option>
                                        </select>
                                    </div>
                                </div>

                                {livePrice > 0 && (
                                    <div className="bg-white/[0.03] border border-emerald-500/20 rounded-2xl px-5 py-4 flex items-center justify-between">
                                        <div>
                                            <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">Price Preview</p>
                                            {liveDiscount > 0 ? (
                                                <div className="flex items-baseline gap-3">
                                                    <span className="text-emerald-400 font-black text-xl">
                                                        ৳{Math.round(livePrice - (livePrice * liveDiscount / 100))}
                                                    </span>
                                                    <span className="text-slate-500 text-sm line-through italic">৳{livePrice}</span>
                                                </div>
                                            ) : (
                                                <span className="text-emerald-400 font-black text-xl">৳{livePrice}</span>
                                            )}
                                        </div>
                                        {liveDiscount > 0 && (
                                            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-3 py-2 text-center">
                                                <p className="text-emerald-400 font-black text-lg">{liveDiscount}%</p>
                                                <p className="text-[9px] text-emerald-600 uppercase font-black tracking-widest">OFF</p>
                                            </div>
                                        )}
                                    </div>
                                )}

                                <button 
                                    disabled={uploading}
                                    type="submit" 
                                    className={`w-full py-4 ${uploading ? 'bg-slate-700' : 'bg-emerald-500 hover:bg-white'} text-[#03040a] font-black uppercase tracking-[4px] text-[10px] rounded-xl transition-all flex items-center justify-center gap-3`}
                                >
                                    {uploading ? 'Synchronizing...' : <><FaSave /> Commit Changes</>}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ManageProducts;