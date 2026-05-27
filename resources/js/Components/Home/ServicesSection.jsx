import React from 'react';
import SectionHeading from '@/Components/Common/SectionHeading';
import { ClipboardCheck, CalendarCheck, IndianRupee, Truck } from 'lucide-react';

const steps = [
    { icon: ClipboardCheck, title: 'Share details', desc: 'Tell us about your car in 60 seconds.' },
    { icon: CalendarCheck, title: 'Schedule inspection', desc: 'Free doorstep inspection at your time.' },
    { icon: IndianRupee, title: 'Best offer', desc: 'Data-backed pricing and instant payout.' },
    { icon: Truck, title: 'Doorstep delivery', desc: 'Paperwork and transfer handled end-to-end.' },
];

const ServicesSection = () => {
    return (
        <section className="home-services">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <SectionHeading
                    eyebrow="Services"
                    title="Everything you need to buy or sell"
                    subtitle="Insurance, warranties, inspection reports, and doorstep delivery."
                />
                <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                    {steps.map((item, index) => (
                        <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-white shadow-elegant">
                                <item.icon size={20} />
                            </div>
                            <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-orange-600">
                                Step {index + 1}
                            </div>
                            <h3 className="mt-2 text-lg font-semibold text-slate-900">{item.title}</h3>
                            <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
