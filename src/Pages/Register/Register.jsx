import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiUser, FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../Components/AuthProvider/AuthProvider'; 
import Swal from 'sweetalert2';

const Register = () => {
    const { createUser, updateUserProfile, googleLogin } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSignUp = async (event) => {
        event.preventDefault();
        const form = event.target;
        const name = form.name.value;
        const email = form.email.value;
        const password = form.password.value;

        try {
            // 1. Create Firebase user
            await createUser(email, password);
            
            // 2. Update Profile (Name & Default Photo)
            await updateUserProfile(name, "https://i.ibb.co/0nbS77y/user.png");

            const userInfo = {
                name: name,
                email: email,
                role: 'user', 
                createdAt: new Date()
            };

            // 3. Sync with Backend Database
            const res = await fetch('https://skin-shaj-server.vercel.app/users', {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify(userInfo)
            });
            
            const data = await res.json();

            if (data.insertedId || data.message === 'User already exists') {
                Swal.fire({
                    icon: 'success',
                    title: 'Registration Successful!',
                    showConfirmButton: false,
                    timer: 1500
                });
                form.reset();
                navigate('/');
            }
        } catch (err) {
            console.error(err);
            Swal.fire({
                icon: 'error',
                title: 'Registration Failed',
            });
        }
    };

    const handleGoogleLogin = async () => {
        try {
            // Execute Google Login
            const result = await googleLogin();
            const user = result.user;
            
            const userInfo = {
                name: user.displayName,
                email: user.email,
                photo: user.photoURL,
                role: 'user',
                lastLogin: new Date()
            };

            // Sync Google user with Backend
            const res = await fetch('https://skin-shaj-server.vercel.app/users', {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify(userInfo)
            });
            
            const data = await res.json();

            if (data.insertedId || data.message === 'User already exists') {
                Swal.fire({
                    icon: 'success',
                    title: 'Google Login Successful!',
                    timer: 1500,
                    showConfirmButton: false
                });
                navigate('/');
            }
        } catch (err) {
            console.error("Google Login Error:", err.message);
            Swal.fire({ 
                icon: 'error', 
                title: 'Google Login Failed', 
                text: err.code === 'auth/configuration-not-found' 
                    ? 'Google provider is not enabled in Firebase Console.' 
                    : err.message 
            });
        }
    };

    return (
        <section className="min-h-screen flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100"
            >
                {/* Left Side Content */}
                <div className="hidden lg:block relative bg-slate-900 overflow-hidden p-12">
                    <div className="absolute inset-0 opacity-30">
                        <img 
                            src="663262629_122189538950834822_4141008457607551494_n.jpg" 
                            alt="Experience" 
                            className="w-full h-full object-cover grayscale"
                        />
                    </div>
                    <div className="relative z-10 h-full flex flex-col justify-between">
                        <div>
                            <span className="text-2xl font-black text-white tracking-tighter block mb-8">
                                SKIN<span className="text-indigo-400">SHAJ</span>
                            </span>
                            <Link to="/">
                                <motion.button 
                                    whileHover={{ x: -5 }}
                                    className="flex items-center gap-2 text-indigo-400 text-xs font-black uppercase tracking-widest hover:text-white transition-colors"
                                >
                                    <FiArrowLeft className="text-lg" />
                                    Back to Home
                                </motion.button>
                            </Link>
                        </div>
                        <div>
                            <h2 className="text-4xl font-black text-white leading-tight mb-6">
                                Start Your <br />
                                <span className="text-indigo-400 font-serif italic">Glow Journey.</span>
                            </h2>
                        </div>
                        <div className="flex items-center gap-6 text-[10px] font-bold text-slate-500 tracking-widest uppercase">
                            <span>Free Shipping</span>
                            <span>Member Rewards</span>
                        </div>
                    </div>
                </div>

                {/* Right Side: Signup Form */}
                <div className="p-8 md:p-16 flex flex-col justify-center">
                    <div className="mb-10 text-center lg:text-left">
                        <h3 className="text-3xl font-black text-slate-900 mb-2">Create Account</h3>
                        <p className="text-slate-500 font-medium text-sm">Join the community today.</p>
                    </div>

                    <form onSubmit={handleSignUp} className="space-y-5">
                        {/* Name Input */}
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                            <div className="relative group">
                                <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                                <input 
                                    name="name"
                                    type="text" 
                                    required
                                    placeholder="Enter your name"
                                    className="w-full h-[55px] bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 outline-none focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50 transition-all font-medium text-black"
                                />
                            </div>
                        </div>

                        {/* Email Input */}
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                            <div className="relative group">
                                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                                <input 
                                    name="email"
                                    type="email" 
                                    required
                                    placeholder="your@email.com"
                                    className="w-full h-[55px] bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 outline-none focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50 transition-all font-medium text-black"
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
                            <div className="relative group">
                                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                                <input 
                                    name="password"
                                    type="password" 
                                    required
                                    placeholder="Min 6 characters"
                                    className="w-full h-[55px] bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 outline-none focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50 transition-all font-medium text-black"
                                />
                            </div>
                        </div>

                        <button type="submit" className="w-full h-[55px] bg-slate-900 text-white rounded-2xl font-bold text-sm tracking-widest flex items-center justify-center gap-3 hover:bg-indigo-600 shadow-xl shadow-slate-200 transition-all active:scale-95 mt-4">
                            CREATE ACCOUNT 
                            <FiArrowRight />
                        </button>
                    </form>

                    <div className="my-8 flex items-center gap-4">
                        <div className="h-[1px] flex-1 bg-slate-100"></div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Or</span>
                        <div className="h-[1px] flex-1 bg-slate-100"></div>
                    </div>

                    <button 
                        onClick={handleGoogleLogin}
                        type="button"
                        className="w-full h-[55px] border border-slate-200 rounded-2xl flex items-center justify-center gap-3 font-bold text-sm text-slate-700 hover:bg-slate-50 transition-all active:scale-95"
                    >
                        <FcGoogle className="text-xl" />
                        Sign up with Google
                    </button>

                    <p className="mt-8 text-center text-sm text-slate-500 font-medium">
                        Already have an account? <Link to="/signin" className="text-indigo-600 font-black hover:underline ml-1">Log In</Link>
                    </p>
                </div>
            </motion.div>
        </section>
    );
};

export default Register;