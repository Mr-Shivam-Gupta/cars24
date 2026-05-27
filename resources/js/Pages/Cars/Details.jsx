import React from 'react';
import { Head, Link } from '@inertiajs/inertia-react';
import GuestLayout from '@/Layouts/GuestLayout';
import PrimaryButton from '@/Components/Common/PrimaryButton';

const CarDetails = () => {
    return (
        <GuestLayout>
            <Head title="Car Details" />
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <nav className="text-xs text-slate-500">
                    <Link href="/">Home</Link> / <Link href="/cars">Used Cars</Link> /{' '}
                    <span className="text-slate-800">BMW 3 Series</span>
                </nav>

                <div className="mt-6 grid gap-10 lg:grid-cols-2">
                    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
                        <img
                            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&q=80"
                            alt="BMW 3 Series"
                            className="h-full w-full object-cover"
                        />
                    </div>

                    <div>
                        <span className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-600">
                            Verified
                        </span>
                        <h1 className="mt-3 text-4xl font-bold text-slate-900">BMW 3 Series 320d Luxury Line</h1>
                        <p className="mt-2 text-sm text-slate-600">18,200 km • Diesel • Automatic • Mumbai</p>

                        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                            <div className="text-3xl font-bold text-slate-900">₹ 28.9L</div>
                            <div className="mt-1 text-sm text-slate-500">EMI starts at ₹54,000/month</div>
                            <div className="mt-5 flex flex-wrap gap-3">
                                <PrimaryButton>Book test drive</PrimaryButton>
                                <button className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700">
                                    View inspection report
                                </button>
                            </div>
                        </div>

                        <div className="mt-6 grid gap-4 md:grid-cols-2">
                            {['200-point inspection', 'RC transfer handled', 'Instant finance options', '7-day buyback'].map(
                                (item) => (
                                    <div key={item} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
                                        {item}
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </GuestLayout>
    );
};

export default CarDetails;
