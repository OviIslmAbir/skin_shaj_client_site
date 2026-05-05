import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../../Components/Navber/Navbar';
import FooterSection from '../../Components/Footer/Footer';
import { Toaster } from 'react-hot-toast';
const Root = () => {
    return (
        <div>
            <Toaster position="top-center" reverseOrder={false} />
            <Navbar></Navbar>
            <Outlet></Outlet>
            <FooterSection></FooterSection>
        </div>
    );
};

export default Root;