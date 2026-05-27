import React from 'react';
import { Head } from '@inertiajs/inertia-react';
import GuestLayout from '@/Layouts/GuestLayout';
import SectionHeading from '@/Components/Common/SectionHeading';

const About = () => {
    return (
        <GuestLayout>
            <Head title="About" />
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <SectionHeading
                    eyebrow="Our story"
                    title="Building trust in used car buying"
                    subtitle="We combine data-backed pricing with doorstep service to make car ownership effortless."
                />
                <div className="mt-10 grid gap-6 lg:grid-cols-3">
                    {[
                        '200-point inspection for every car',
                        'Transparent pricing with real market data',
                        'RC transfer and paperwork handled for you',
                    ].map((item) => (
                        <div key={item} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                            <h3 className="text-lg font-semibold text-slate-900">{item}</h3>
                            <p className="mt-2 text-sm text-slate-600">
                                Premium experience from browsing to delivery, built for modern buyers and sellers.
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </GuestLayout>
    );
};

export default About;
