import React from 'react';
import { Head, Link } from '@inertiajs/inertia-react';
import GuestLayout from '@/Layouts/GuestLayout';
import SectionHeading from '@/Components/Common/SectionHeading';
import CarCard from '@/Components/Common/CarCard';

const cars = [
    {
        title: 'BMW 3 Series 320d Luxury Line',
        price: '₹ 28.9L',
        meta: '18,200 km • Diesel • Automatic',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80',
    },
    {
        title: 'Hyundai Creta SX(O) Diesel',
        price: '₹ 16.9L',
        meta: '14,200 km • Diesel • Automatic',
        image: 'https://images.unsplash.com/photo-1493238792000-8113da705763?w=900&q=80',
    },
    {
        title: 'Honda City ZX CVT',
        price: '₹ 11.8L',
        meta: '24,900 km • Petrol • Automatic',
        image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=900&q=80',
    },
    {
        title: 'Tata Nexon EV Max',
        price: '₹ 18.4L',
        meta: '8,600 km • Electric • Automatic',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80',
    },
];

const CarsIndex = () => {
    return (
        <GuestLayout>
            <Head title="Cars" />
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <nav className="text-xs text-slate-500">
                    <Link href="/">Home</Link> / <span className="text-slate-800">Used Cars</span>
                </nav>
                <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                    <SectionHeading
                        title="Used cars for sale"
                        subtitle="Browse verified listings and compare prices instantly."
                    />
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Search by brand or model"
                            className="h-11 rounded-xl border border-slate-200 px-4 text-sm"
                        />
                        <button className="h-11 rounded-xl bg-gradient-primary px-4 text-sm font-semibold text-white shadow-elegant">
                            Search
                        </button>
                    </div>
                </div>

                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {cars.map((car) => (
                        <CarCard key={car.title} {...car} />
                    ))}
                </div>
            </div>
        </GuestLayout>
    );
};

export default CarsIndex;
