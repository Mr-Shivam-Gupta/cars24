import React from 'react';
import SectionHeading from '@/Components/Common/SectionHeading';

const testimonials = [
    {
        name: 'Aarav Mehta',
        city: 'Mumbai',
        text: 'Bought my BMW 3 Series in under a week. Verification and paperwork were flawless.',
    },
    {
        name: 'Priya Sharma',
        city: 'Bangalore',
        text: 'Sold my old Creta and got 12% more than other quotes. Pickup was same-day.',
    },
    {
        name: 'Rohan Kapoor',
        city: 'Delhi',
        text: 'Premium experience start to finish. The car was exactly as described.',
    },
];

const Testimonials = () => {
    return (
        <section className="home-testimonials">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <SectionHeading title="What customers say" subtitle="Real stories from verified buyers." />
                <div className="mt-10 grid gap-5 md:grid-cols-3">
                    {testimonials.map((item) => (
                        <div key={item.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                            <p className="text-sm text-slate-600">"{item.text}"</p>
                            <div className="mt-4 text-sm font-semibold text-slate-900">{item.name}</div>
                            <div className="text-xs text-slate-500">{item.city}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
