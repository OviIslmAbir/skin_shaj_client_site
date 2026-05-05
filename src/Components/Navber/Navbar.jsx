import React, { useContext, useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiSearch, FiX, FiShoppingCart, FiUser, FiHeart, FiLogOut, FiLayout, FiShoppingBag, FiEdit3, FiImage } from "react-icons/fi";
import { IoHomeOutline } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdOutlineAssignment } from "react-icons/md";
import { FaBoxOpen } from 'react-icons/fa';
import { AuthContext } from '../../Components/AuthProvider/AuthProvider';
import toast from 'react-hot-toast';

const Navbar = () => {
    const { user, logOut, updateUserProfile } = useContext(AuthContext); 
    const [isAdmin, setIsAdmin] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [cartCount, setCartCount] = useState(0); 
    const navigate = useNavigate(); 


    const closeDrawer = () => {
        const drawerCheckbox = document.getElementById('my-drawer-5');
        if (drawerCheckbox) drawerCheckbox.checked = false;
    };

    useEffect(() => {
        const updateCount = () => {
            const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
            const totalItems = savedCart.reduce((acc, item) => acc + (Number(item.quantity) || 0), 0);
            setCartCount(totalItems);
        };

        updateCount();
        window.addEventListener('storage', updateCount);
        window.addEventListener('cartUpdate', updateCount);

        return () => {
            window.removeEventListener('storage', updateCount);
            window.removeEventListener('cartUpdate', updateCount);
        };
    }, []);

    useEffect(() => {
        if (user?.email) {
            fetch(`https://skin-shaj-server.vercel.app/users/admin/${user?.email}`)
                .then(res => res.json())
                .then(data => {
                    setIsAdmin(data.admin); 
                });
        }
    }, [user]);

    const handleLogOut = () => {
        logOut()
            .then(() => {
                toast.success('Logged out successfully');
                navigate('/');
            })
            .catch(err => console.log(err));
    };

    const handleSearch = (e, isButtonClick = false) => {
        let searchText = "";
        if (isButtonClick) {
            const pcInput = document.getElementById('pc-search-input');
            const mobileInput = document.getElementById('mobile-search-input');
            searchText = pcInput?.value || mobileInput?.value || "";
        } else if (e.key === 'Enter') {
            searchText = e.target.value;
        }

        if (searchText.trim()) {
            navigate(`/allProducts?search=${searchText.trim()}`);
            setIsSearchOpen(false); 
        }
    };

    const navLinkStyles = ({ isActive }) => 
        `text-[13px] font-bold tracking-wider transition-all duration-300 hover:text-indigo-600 ${
            isActive ? 'text-indigo-600 border-b-2 border-indigo-600 pb-1' : 'text-slate-500'
        }`;

    return (
        <div className='sticky top-0 z-[60] bg-white border-b border-slate-100 shadow-sm'> 
            <div className='container mx-auto px-4'>
                
                {/* Mobile Search Overlay */}
                {isSearchOpen && (
                    <div className="lg:hidden fixed inset-0 bg-white z-[70] p-4 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
                        <div className="flex justify-between items-center">
                            <span className="font-bold text-slate-800">Search Products</span>
                            <FiX className="text-2xl text-slate-400 cursor-pointer" onClick={() => setIsSearchOpen(false)} />
                        </div>
                        <div className="relative w-full h-[50px]">
                            <input
                                id="mobile-search-input"
                                autoFocus
                                onKeyDown={handleSearch}
                                type="search"
                                placeholder="What are you looking for?"
                                className="w-full h-full bg-slate-50 rounded-xl pl-12 pr-4 outline-none border border-slate-200 focus:border-indigo-500"
                            />
                            <FiSearch 
                                onClick={() => handleSearch(null, true)}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl cursor-pointer" 
                            />
                        </div>
                    </div>
                )}

                {/* Main Navbar Row */}
                <div className="flex items-center justify-between h-[75px] lg:h-[90px]">
                    
                    <div className="flex items-center gap-4 flex-shrink-0">
                        <label htmlFor="my-drawer-5" className="lg:hidden cursor-pointer p-2 hover:bg-slate-50 rounded-lg">
                            <GiHamburgerMenu className='text-2xl text-slate-700' />
                        </label>
                        <Link to='/' className="flex items-center">
                            <span className="text-2xl md:text-3xl font-black tracking-tighter text-slate-900">
                                SKIN<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">SHAJ</span>
                            </span>
                        </Link>
                    </div>

                    {/* Search Bar Section (Desktop) */}
                    <div className="hidden lg:flex flex-1 justify-center px-8">
                        <div className="relative w-full max-w-[600px] group">
                            <input
                                id="pc-search-input"
                                onKeyDown={(e) => handleSearch(e)} 
                                type="search"
                                placeholder="Search premium skincare..."
                                className="w-full h-[48px] bg-slate-50 border border-slate-200 rounded-full pl-6 pr-[120px] outline-none focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-400 transition-all duration-300"
                            />
                            <div className="absolute right-1 top-1 h-[40px]">
                                <button 
                                    onClick={() => handleSearch(null, true)}
                                    className="h-full px-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs rounded-full hover:shadow-lg hover:opacity-90 transition-all flex items-center gap-2"
                                >
                                    <FiSearch className="text-base" />
                                    SEARCH
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-center gap-3 md:gap-6 flex-shrink-0">
                        {user && isAdmin && (
                            <Link to="/dashboard/adminHome" className="hidden md:flex p-2 text-indigo-600 hover:scale-110 transition-transform" title="Admin Dashboard">
                                <FiLayout className="text-[22px]" />
                            </Link>
                        )}
                        <button className="hidden md:flex p-2 text-slate-500 hover:text-indigo-600 transition-colors">
                            <FiHeart className="text-[22px]" />
                        </button>
                        <Link to="/cart" className="relative p-2 text-slate-700 hover:text-indigo-600 transition-colors">
                            <FiShoppingCart className="text-[24px]" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-gradient-to-tr from-rose-500 to-pink-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        {user ? (
                            <div className="dropdown dropdown-end">
                                <label tabIndex={0} className="btn btn-ghost btn-circle avatar border-2 border-indigo-100">
                                    <div className="w-10 rounded-full">
                                        <img src={user?.photoURL || "https://i.ibb.co/mJR7z0N/user-placeholder.png"} alt="profile" />
                                    </div>
                                </label>
                                <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-4 shadow-2xl bg-white rounded-2xl w-64 border border-slate-100">
                                    <div className="px-2 pb-3 mb-2 border-b border-slate-50">
                                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Client Portal</p>
                                        <p className="text-sm font-bold text-slate-800 truncate">{user?.displayName || 'SkinShaj User'}</p>
                                    </div>
                                    <li><Link to="/profile" className="py-2 font-bold"><FiUser /> Profile Settings</Link></li>
                                    <li><Link to="/my-order" className="py-2 font-bold"><FiShoppingBag /> My Orders</Link></li>
                                    {isAdmin && <li><Link to="/dashboard/adminHome" className="py-2 font-bold text-indigo-600"><FiLayout /> Admin Dashboard</Link></li>}
                                    <li>
                                        <button onClick={handleLogOut} className="py-2 font-bold text-rose-500 hover:bg-rose-50">
                                            <FiLogOut /> Sign Out
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        ) : (
                            <Link to="/signIn" className="hidden md:flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-full hover:bg-slate-800 transition-all shadow-md">
                                <FiUser className="text-lg" />
                                Login
                            </Link>
                        )}
                    </div>
                </div>

                {/* Sub Menu PC */}
                <div className="hidden lg:flex items-center justify-center border-t border-slate-50 py-3 gap-12">
                    <NavLink to="/allProducts" className={navLinkStyles}>ALL PRODUCTS</NavLink>
                    <NavLink to="/newarrival" className={navLinkStyles}>NEW ARRIVALS</NavLink>
                    <NavLink to="/bestseller" className={navLinkStyles}>BEST SELLERS</NavLink>
                    <NavLink to="/contact" className={navLinkStyles}>SUPPORT</NavLink>
                </div>
            </div>

            {/* Mobile Bottom Navigation */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 h-[65px] bg-white border-t border-slate-100 flex justify-around items-center px-4 z-50 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
                <NavLink to="/" className={({isActive}) => `flex flex-col items-center gap-1 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
                    <IoHomeOutline className="text-2xl" />
                    <span className="text-[10px] font-bold">Home</span>
                </NavLink>
                <NavLink to="/allProducts" className={({isActive}) => `flex flex-col items-center gap-1 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
                    <FaBoxOpen className="text-2xl" />
                    <span className="text-[10px] font-bold">Shop</span>
                </NavLink>
                <button onClick={() => setIsSearchOpen(true)} className="flex flex-col items-center -mt-8">
                    <div className="bg-gradient-to-tr from-indigo-600 to-purple-600 p-4 rounded-full text-white shadow-lg border-4 border-white active:scale-90 transition-transform">
                        <FiSearch className="text-xl" />
                    </div>
                </button>
                <NavLink to="/my-order" className={({isActive}) => `flex flex-col items-center gap-1 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
                    <MdOutlineAssignment className="text-2xl" />
                    <span className="text-[10px] font-bold">Orders</span>
                </NavLink>
                <NavLink to="/cart" className={({isActive}) => `flex flex-col items-center gap-1 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
                    <div className="relative">
                        <FiShoppingCart className="text-2xl" />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-[9px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                                {cartCount}
                            </span>
                        )}
                    </div>
                    <span className="text-[10px] font-bold">Cart</span>
                </NavLink>
            </div>

            {/* Drawer for Mobile */}
            <div className="drawer drawer-start">
                <input id="my-drawer-5" type="checkbox" className="drawer-toggle" />
                <div className="drawer-side z-[80]">
                    <label htmlFor="my-drawer-5" className="drawer-overlay"></label>
                    <div className="menu p-6 w-72 min-h-full bg-white text-slate-800">
                        <div className="mb-8 flex justify-between items-center">
                           <span className="text-2xl font-black text-indigo-600">SKINSHAJ</span>
                           <label htmlFor="my-drawer-5" className="cursor-pointer lg:hidden"><FiX className="text-2xl" /></label>
                        </div>
                        <nav className="flex flex-col gap-5 font-bold text-sm tracking-wide">
                            {user && (
                                <div className="p-4 bg-slate-50 rounded-2xl mb-4 border border-indigo-50">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active System User</p>
                                    <p className="text-indigo-600 truncate">{user.displayName}</p>
                                </div>
                            )}
                            <Link to="/allProducts" onClick={closeDrawer} className="hover:text-indigo-600 flex items-center gap-3"><FaBoxOpen /> Shop All</Link>
                            <Link to="/my-order" onClick={closeDrawer} className="hover:text-indigo-600 flex items-center gap-3"><MdOutlineAssignment /> My Orders</Link>
                            <Link to="/cart" onClick={closeDrawer} className="hover:text-indigo-600 flex items-center gap-3"><FiShoppingCart /> My Cart ({cartCount})</Link>
                            <Link to="/profile" onClick={closeDrawer} className="hover:text-indigo-600 flex items-center gap-3"><FiUser /> Profile Settings</Link>
                            {isAdmin && <Link to="/dashboard/adminHome" onClick={closeDrawer} className="text-indigo-600 flex items-center gap-3"><FiLayout /> Admin Dashboard</Link>}
                            <hr className="border-slate-100" />
                            <Link to="/contact" onClick={closeDrawer} className="hover:text-indigo-600">Support Hub</Link>
                            {!user && (
                                <Link to="/signIn" onClick={closeDrawer} className="flex items-center gap-2 text-indigo-600">
                                    <FiUser /> Login
                                </Link>
                            )}
                            {user && <button onClick={() => { handleLogOut(); closeDrawer(); }} className="text-rose-500 text-left flex items-center gap-2 mt-4"><FiLogOut /> Termination Sequence (Logout)</button>}
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;