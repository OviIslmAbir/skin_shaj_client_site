import React, { useContext, useState } from 'react';
import { AuthContext } from '../../Components/AuthProvider/AuthProvider';
import { FiCamera, FiUser, FiMail, FiCheck, FiHome, FiLoader, FiShield } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const Profile = () => {
    const { user, updateUserProfile } = useContext(AuthContext);
    const [loading, setLoading] = useState(false);
    const [name, setName] = useState(user?.displayName || '');
    const [photo, setPhoto] = useState(user?.photoURL || 'https://via.placeholder.com/150');

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', 'skinshaj_preset'); 

        setLoading(true);
        try {
            const res = await fetch(`https://api.cloudinary.com/v1_1/dkv1gb9rf/image/upload`, {
                method: 'POST',
                body: formData,
            });
            const data = await res.json();
            setPhoto(data.secure_url);
            toast.success("Visual identity updated in the grid!");
        } catch (err) {
            toast.error("Uplink failed!");
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // ১. Firebase প্রোফাইল আপডেট
            await updateUserProfile(name, photo);
            
            // ২. ডাটাবেজে আপডেট পাঠানো
            const response = await fetch(`https://skin-shaj-server.vercel.app/users/${user.email}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, photo })
            });

            const data = await response.json();

            // যদি ডাটাবেজে অন্তত একটি ডকুমেন্ট ম্যাচ করে বা মডিফাই হয়
            if (data.matchedCount > 0 || data.modifiedCount > 0) {
                toast.success("SUCCESS: Profile Update!");
            } else {
                toast.error("User not found in database!");
            }

        } catch (error) {
            console.error(error);
            toast.error("ERROR: Sync sequence interrupted!"); 
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#050505] text-[#E2E8F0] pt-28 pb-10 px-4 font-mono selection:bg-cyan-500/30">
            {/* Cyber Grid Background */}
            <div className="fixed inset-0 z-0 opacity-20 pointer-events-none" 
                 style={{ backgroundImage: `linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)`, 
                 backgroundSize: '40px 40px' }}>
            </div>

            <div className="max-w-xl mx-auto relative z-10">
                {/* Profile Card */}
                <div className="bg-[#0A0A0A] border border-cyan-500/20 rounded-[2rem] shadow-[0_0_50px_-12px_rgba(6,182,212,0.15)] overflow-hidden transition-all hover:border-cyan-500/40">
                    
                    {/* Dark Banner */}
                    <div className="h-32 bg-gradient-to-r from-cyan-900/40 to-blue-900/40 border-b border-cyan-500/10 flex items-center justify-end px-8">
                        <FiShield className="text-cyan-500/30 text-4xl" />
                    </div>

                    <div className="px-8 pb-12 relative">
                        {/* Avatar Matrix */}
                        <div className="relative -mt-16 mb-8 flex justify-center lg:justify-start">
                            <div className="relative group">
                                <div className="absolute -inset-1.5 bg-cyan-500 rounded-[2.6rem] opacity-20 group-hover:opacity-40 blur transition duration-500"></div>
                                <img 
                                    src={photo} 
                                    alt="User" 
                                    className="relative w-32 h-32 rounded-[2.5rem] object-cover border-4 border-[#0A0A0A] grayscale-[30%] group-hover:grayscale-0 transition-all duration-700"
                                />
                                <label className="absolute bottom-1 right-1 p-2.5 bg-cyan-600 text-black rounded-xl cursor-pointer hover:bg-cyan-400 transition-all shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                                    <FiCamera size={18} />
                                    <input type="file" className="hidden" onChange={handleImageUpload} />
                                </label>
                            </div>
                        </div>

                        {/* Status Label */}
                        <div className="mb-8 flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></div>
                            <span className="text-[10px] font-black tracking-[0.3em] text-cyan-500 uppercase">System Active</span>
                        </div>

                        <form onSubmit={handleUpdate} className="space-y-6">
                            {/* Input Field: Identity */}
                            <div className="space-y-2 group">
                                <label className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.4em] group-focus-within:text-cyan-500 transition-colors">User.Identity_Name</label>
                                <div className="relative">
                                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-cyan-500" />
                                    <input 
                                        type="text" 
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full pl-12 pr-4 py-4 bg-[#0F0F0F] border border-white/5 rounded-xl focus:border-cyan-500/50 outline-none text-white transition-all tracking-wider"
                                        placeholder="Set Name..."
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.4em]">User.Access_Email</label>
                                <div className="relative">
                                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-700" />
                                    <input 
                                        type="email" 
                                        value={user?.email} 
                                        disabled 
                                        className="w-full pl-12 pr-4 py-4 bg-[#080808] border border-white/5 rounded-xl text-slate-600 cursor-not-allowed font-medium italic"
                                    />
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <button 
                                    type="submit"
                                    disabled={loading}
                                    className="relative px-6 py-4 bg-cyan-600 text-black font-black uppercase tracking-widest rounded-xl hover:bg-cyan-400 transition-all active:scale-95 disabled:opacity-50 overflow-hidden shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                                >
                                    {loading ? <FiLoader className="animate-spin mx-auto" /> : (
                                        <div className="flex items-center justify-center gap-2">
                                            <FiCheck size={18}/> Save
                                        </div>
                                    )}
                                </button>

                                <Link 
                                    to="/"
                                    className="px-6 py-4 bg-transparent border border-white/10 text-slate-400 font-black uppercase tracking-widest rounded-xl hover:bg-white/5 hover:text-white transition-all flex items-center justify-center gap-2"
                                >
                                    <FiHome size={18}/> EXIT
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;