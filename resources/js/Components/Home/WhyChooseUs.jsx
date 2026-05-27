import React from 'react';
import SectionHeading from '@/Components/Common/SectionHeading';
import { ShieldCheck, Wallet, FileCheck, TrendingUp } from 'lucide-react';

const features = [
    { icon: ShieldCheck, title: 'Verified cars', desc: '200-point inspection on every car.' },
    { icon: Wallet, title: 'Instant valuation', desc: 'Get the best price in 60 seconds.' },
    { icon: FileCheck, title: 'Hassle-free RC', desc: 'Paperwork handled door to door.' },
    { icon: TrendingUp, title: 'Best market price', desc: 'Data-driven, transparent pricing.' },
];

const WhyChooseUs = () => {
    return (
        <section className="home-why-choose">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <SectionHeading
                    eyebrow="Why Cars24"
                    title="A premium experience for buyers and sellers"
                    subtitle="Transparent pricing, quality checks, and easy financing."
                />
                <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                    {features.map((item) => (
                        <div
                            key={item.title}
                            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover-lift"
                        >
                            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-white shadow-elegant">
                                <item.icon size={20} />
                            </div>
                            <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
                            <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
