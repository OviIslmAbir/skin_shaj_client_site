import React, { useContext, useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiArrowRight, FiArrowLeft, FiEye, FiEyeOff } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../Components/AuthProvider/AuthProvider';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

const Login = () => {
    const { login, googleLogin, resetPassword } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [showPassword, setShowPassword] = useState(false);

    const from = location.state?.from?.pathname || "/";
    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const userEmail = watch("email");

    // Email/Password Login Handler
    const onSubmit = data => {
        login(data.email, data.password)
            .then(() => {
                toast.success('Welcome back! Login Successful. 🚀');
                navigate(from, { replace: true });
            })
            .catch(error => {
                toast.error('Invalid Email or Password!');
                console.error(error);
            });
    };

    // Google Login Handler with Localhost Server Sync
    const handleGoogleLogin = () => {
        googleLogin()
            .then(result => {
                const user = result.user;
                const userInfo = {
                    name: user.displayName,
                    email: user.email,
                    photo: user.photoURL,
                    role: 'user' 
                };

                fetch('https://skin-shaj-server.vercel.app/users', {
                    method: 'POST',
                    headers: { 'content-type': 'application/json' },
                    body: JSON.stringify(userInfo)
                })
                .then(res => res.json())
                .then(data => {
                    if (data.insertedId || data.message === 'User already exists') {
                        toast.success('Logged in with Google! 🚀');
                        navigate(from, { replace: true });
                    }
                });
            })
            .catch(error => {
                toast.error('Google Sign-In failed!');
                console.error(error);
            });
    };

    const handleForgetPassword = () => {
        if (!userEmail) {
            toast.error('Please enter your email address first!');
            return;
        }
        resetPassword(userEmail)
            .then(() => toast.success('Reset email sent!'))
            .catch(() => toast.error('Could not send reset email.'));
    };

    return (
        <section className="min-h-screen flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100"
            >
                {/* Left Side: Brand Content */}
                <div className="hidden lg:block relative bg-slate-900 overflow-hidden p-12">
                    <div className="absolute inset-0 opacity-40">
                        <img 
                            src="663262629_122189538950834822_4141008457607551494_n.jpg" 
                            alt="SkinShaj Branding" 
                            className="w-full h-full object-cover grayscale"
                        />
                    </div>
                    <div className="relative z-10 h-full flex flex-col justify-between">
                        <div>
                            <span className="text-2xl font-black text-white tracking-tighter block mb-8">
                                SKIN<span className="text-indigo-400">SHAJ</span>
                            </span>
                            <Link to="/">
                                <motion.button whileHover={{ x: -5 }} className="flex items-center gap-2 text-indigo-400 text-xs font-black uppercase tracking-widest hover:text-white transition-colors">
                                    <FiArrowLeft className="text-lg" /> Back to Home
                                </motion.button>
                            </Link>
                        </div>
                        <div>
                            <h2 className="text-4xl font-black text-white leading-tight mb-6 italic uppercase">Please Login</h2>
                            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">Access exclusive offers and personalized skincare routines.</p>
                        </div>
                        <div className="flex items-center gap-4 text-xs font-bold text-slate-500 tracking-widest uppercase">
                            <span>100% Authentic</span>
                            <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                            <span>Premium Quality</span>
                        </div>
                    </div>
                </div>

                {/* Right Side: Login Form */}
                <div className="p-8 md:p-16 flex flex-col justify-center">
                    <div className="mb-10 text-center lg:text-left">
                        <h3 className="text-3xl font-black text-slate-900 mb-2 italic uppercase">Welcome Back</h3>
                        <p className="text-slate-500 font-medium text-sm">Please enter your details to login.</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <div className="space-y-2 text-start">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                            <div className="relative group">
                                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                                <input 
                                    type="email" 
                                    placeholder="your@email.com"
                                    className={`w-full h-[55px] bg-slate-50 border ${errors.email ? 'border-red-400' : 'border-slate-200'} rounded-2xl pl-12 pr-4 outline-none focus:bg-white focus:border-indigo-600 transition-all font-medium`}
                                    {...register("email", { required: "Email is required" })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2 text-start">
                            <div className="flex justify-between items-center px-1">
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Password</label>
                                <button type="button" onClick={handleForgetPassword} className="text-[10px] font-black text-indigo-600 hover:underline">Forgot Password?</button>
                            </div>
                            <div className="relative group">
                                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    placeholder="••••••••"
                                    className={`w-full h-[55px] bg-slate-50 border ${errors.password ? 'border-red-400' : 'border-slate-200'} rounded-2xl pl-12 pr-4 outline-none focus:bg-white focus:border-indigo-600 transition-all font-medium`}
                                    {...register("password", { required: "Password is required" })}
                                />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    {showPassword ? <FiEyeOff /> : <FiEye />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" className="w-full h-[55px] bg-slate-900 text-white rounded-2xl font-bold text-sm tracking-widest flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all">
                            SIGN IN <FiArrowRight />
                        </button>
                    </form>

                    <div className="my-8 flex items-center gap-4">
                        <div className="h-[1px] flex-1 bg-slate-100"></div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Or Continue With</span>
                        <div className="h-[1px] flex-1 bg-slate-100"></div>
                    </div>

                    <button onClick={handleGoogleLogin} className="w-full h-[55px] border border-slate-200 rounded-2xl flex items-center justify-center gap-3 font-bold text-sm text-slate-700 hover:bg-slate-50 transition-all">
                        <FcGoogle className="text-xl" /> Continue with Google
                    </button>

                    <p className="mt-10 text-center text-sm text-slate-500 font-medium">
                        Don't have an account? <Link to="/signUp" className="text-red-500 font-black hover:underline ml-1">Sign Up Now</Link>
                    </p>
                </div>
            </motion.div>
        </section>
    );
};

export default Login;