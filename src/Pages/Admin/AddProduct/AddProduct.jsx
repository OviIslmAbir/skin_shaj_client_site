import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FaCloudUploadAlt, FaRocket, FaTags, FaInfoCircle, FaPercentage } from 'react-icons/fa';
import toast from 'react-hot-toast';


const AddProduct = () => {
    const { register, handleSubmit, reset, watch, setValue } = useForm();
    const [loading, setLoading] = useState(false);
    const [uploading, setUploading] = useState(false);


    const inputStyle = "w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-3.5 text-white focus:outline-none focus:border-emerald-500/50 transition-all placeholder:text-slate-600 text-sm";
    const labelStyle = "block text-[10px] uppercase tracking-[3px] text-slate-500 font-black mb-2 ml-1";


    const price = watch("price");
    const dPrice = watch("discount_price");
    
    React.useEffect(() => {
        if (price && dPrice) {
            const percentage = Math.round(((price - dPrice) / price) * 100);
            setValue("discount_percentage", `${percentage}%`);
        }
    }, [price, dPrice, setValue]);


const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        formData.append('upload_preset', 'skinshaj_preset'); 

        try {

            const res = await fetch(`https://api.cloudinary.com/v1_1/dkv1gb9rf/image/upload`, {
                method: 'POST',
                body: formData
            });
            
            const imageData = await res.json();
            
            if (imageData.secure_url) {
                setValue("image", imageData.secure_url);
                toast.success("Image Synced to Cloud!");
            } else {

                console.error("Cloudinary Error:", imageData);
                toast.error(imageData.error?.message || "Upload Failed!");
            }
        } catch (err) {
            console.error("Network Error:", err);
            toast.error("Cloud Sync Failed!");
        } finally {
            setUploading(false);
        }
    };
    const onSubmit = async (data) => {
        if (!data.image) {
            toast.error("Please provide a product image!");
            return;
        }

        setLoading(true);
        
        const productData = {
            ...data,
            price: parseFloat(data.price),
            discount_price: parseFloat(data.discount_price),
            in_stock: data.in_stock === "true",
            total_sell: parseInt(data.total_sell || 0),
            rating: parseFloat(data.rating || 0),
            isBestseller: data.tags?.includes('bestseller') || false,
            isNewArrival: data.tags?.includes('newArrival') || false
        };

        try {
            const response = await fetch('https://skin-shaj-server.vercel.app/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productData)
            });

            if (response.ok) {
                toast.success("Product Deployed to Nexus Grid!");
                reset();
            } else {
                toast.error("Deployment Failed!");
            }
        } catch (error) {
            toast.error("Backend Connection Error!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.98 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-5xl mx-auto"
        >
            {/* Header Section */}
            <div className="flex items-center gap-4 mb-10">
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                    <FaCloudUploadAlt className="text-3xl text-emerald-500" />
                </div>
                <div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tighter italic">Initialize New Product</h2>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[4px]">Skinshaj Nexus Protocol v3.1</p>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    {/* Basic Specifications */}
                    <div className="space-y-5 bg-white/[0.02] p-8 rounded-[32px] border border-white/5 backdrop-blur-sm shadow-xl">
                        <div className="flex items-center gap-2 mb-4">
                            <FaInfoCircle className="text-emerald-500 text-xs" />
                            <span className="text-[10px] font-black text-white uppercase tracking-widest">Core Specifications</span>
                        </div>
                        
                        <div>
                            <label className={labelStyle}>Product Name</label>
                            <input {...register("name", { required: true })} placeholder="e.g. Midnight Recovery Glow Serum" className={inputStyle} />
                        </div>

                        {/* Image Upload Input */}
                        <div>
                            <label className={labelStyle}>Product Image (Auto-Cloud)</label>
                            <div className="relative group">
                                <input 
                                    type="file" 
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                                />
                                <div className={`${inputStyle} flex items-center justify-between border-dashed border-2 border-emerald-500/20 group-hover:border-emerald-500/40 transition-colors`}>
                                    <span className="text-slate-500 truncate mr-2">
                                        {uploading ? "Uploading..." : watch("image") ? "Image Received ✅" : "Drop or Click to Upload"}
                                    </span>
                                    <FaCloudUploadAlt className={watch("image") ? "text-emerald-500" : "text-slate-600"} />
                                </div>
                            </div>
                            <input type="hidden" {...register("image", { required: true })} />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className={labelStyle}>Brand</label>
                                <input {...register("brand", { required: true })} placeholder="Skinshaj Luxe" className={inputStyle} />
                            </div>
                            <div>
                                <label className={labelStyle}>Category</label>
                                <select {...register("category")} className={inputStyle}>
                                    <option value="Serum" className="bg-[#080910]">Serum</option>
                                    <option value="Cleanser" className="bg-[#080910]">Cleanser</option>
                                    <option value="Cream" className="bg-[#080910]">Cream</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Pricing & Logic */}
                    <div className="space-y-5 bg-white/[0.02] p-8 rounded-[32px] border border-white/5 backdrop-blur-sm shadow-xl">
                        <div className="flex items-center gap-2 mb-4">
                            <FaPercentage className="text-emerald-500 text-xs" />
                            <span className="text-[10px] font-black text-white uppercase tracking-widest">Market Metrics</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className={labelStyle}>Base Price (৳)</label>
                                <input type="number" {...register("price", { required: true })} placeholder="1200" className={inputStyle} />
                            </div>
                            <div>
                                <label className={labelStyle}>Discount Price (৳)</label>
                                <input type="number" {...register("discount_price")} placeholder="840" className={inputStyle} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className={labelStyle}>Discount Tag</label>
                                <input {...register("discount_percentage")} readOnly placeholder="Auto" className={`${inputStyle} bg-emerald-500/5 text-emerald-400 font-bold border-emerald-500/20`} />
                            </div>
                            <div>
                                <label className={labelStyle}>Inventory</label>
                                <select {...register("in_stock")} className={inputStyle}>
                                    <option value="true" className="bg-[#080910]">In Stock</option>
                                    <option value="false" className="bg-[#080910]">Out of Stock</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className={labelStyle}>Total Sell</label>
                                <input type="number" {...register("total_sell")} placeholder="850" className={inputStyle} />
                            </div>
                            <div>
                                <label className={labelStyle}>Rating</label>
                                <input step="0.1" type="number" {...register("rating")} placeholder="4.8" className={inputStyle} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Status Tags */}
                <div className="bg-white/[0.02] p-8 rounded-[32px] border border-white/5 shadow-lg">
                    <div className="flex items-center gap-2 mb-6">
                        <FaTags className="text-emerald-500 text-xs" />
                        <span className="text-[10px] font-black text-white uppercase tracking-widest">Classification Nodes</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-8">
                        <label className="flex items-center gap-4 cursor-pointer group">
                            <div className="relative">
                                <input type="checkbox" value="bestseller" {...register("tags")} className="w-6 h-6 rounded-lg border-white/10 bg-white/5 text-emerald-500 focus:ring-0 appearance-none checked:bg-emerald-500" />
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-has-[:checked]:opacity-100 text-[#03040a] text-xs font-bold">✓</div>
                            </div>
                            <span className="text-xs font-bold uppercase tracking-[2px] text-slate-400 group-hover:text-emerald-400">Bestseller</span>
                        </label>
                        
                        <label className="flex items-center gap-4 cursor-pointer group">
                            <div className="relative">
                                <input type="checkbox" value="newArrival" {...register("tags")} className="w-6 h-6 rounded-lg border-white/10 bg-white/5 text-emerald-500 focus:ring-0 appearance-none checked:bg-emerald-500" />
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-has-[:checked]:opacity-100 text-[#03040a] text-xs font-bold">✓</div>
                            </div>
                            <span className="text-xs font-bold uppercase tracking-[2px] text-slate-400 group-hover:text-emerald-400">New Arrival</span>
                        </label>
                    </div>
                </div>

                {/* Text Content */}
                <div className="bg-white/[0.02] p-8 rounded-[32px] border border-white/5 space-y-6 shadow-xl">
                    <div>
                        <label className={labelStyle}>Usage Protocol</label>
                        <textarea rows="2" {...register("usage")} className={inputStyle}></textarea>
                    </div>
                    <div>
                        <label className={labelStyle}>Description</label>
                        <textarea rows="4" {...register("description")} className={inputStyle}></textarea>
                    </div>
                </div>

                <div className="flex justify-end pt-4 pb-10">
                    <button 
                        disabled={loading || uploading}
                        className="group relative flex items-center gap-4 px-12 py-5 bg-emerald-500 text-[#03040a] font-black uppercase tracking-[4px] text-xs rounded-2xl hover:bg-white transition-all disabled:opacity-50 overflow-hidden"
                    >
                        {loading ? "Transmitting..." : <><FaRocket className="animate-bounce" /> Initialize Deployment</>}
                    </button>
                </div>
            </form>
        </motion.div>
    );
};

export default AddProduct;