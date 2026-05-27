import React from 'react';
import Navbar from '@/Components/Layout/Navbar';
import Footer from '@/Components/Layout/Footer';

const GuestLayout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Navbar />
            <main className="flex-1 pt-20 pb-16 md:pb-0">{children}</main>
            <Footer />
        </div>
    );
};

export default GuestLayout;
