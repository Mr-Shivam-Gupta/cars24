import React from 'react';
import { Head, Link } from '@inertiajs/inertia-react';
import GuestLayout from '@/Layouts/GuestLayout';
import PrimaryButton from '@/Components/Common/PrimaryButton';
import { ClipboardList, CalendarCheck, IndianRupee, Banknote } from 'lucide-react';

const steps = [
    { icon: ClipboardList, title: 'Enter details', desc: 'Tell us about your car in 60 seconds.' },
    { icon: CalendarCheck, title: 'Schedule inspection', desc: 'Free home inspection at your doorstep.' },
    { icon: IndianRupee, title: 'Get best offer', desc: 'Receive the best market price instantly.' },
    { icon: Banknote, title: 'Instant payment', desc: 'Money in your bank the same day.' },
];

const SellCarIndex = () => {
    return (
        <GuestLayout>
            <Head title="Sell Your Car" />
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 -z-10 bg-gradient-soft" />
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
                    <div>
                        <span className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-600">
                            Free valuation
                        </span>
                        <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
                            Sell your car at the <span className="text-gradient">best price</span>
                        </h1>
                        <p className="mt-4 text-lg text-slate-600">
                            Free home inspection. Best market price. Money in your account the same day.
                        </p>
                        <form className="mt-7 flex flex-col gap-3 sm:flex-row">
                            <input
                                type="text"
                                placeholder="Enter car number (MH 12 AB 1234)"
                                className="h-12 flex-1 rounded-xl border border-slate-200 px-4 text-sm uppercase"
                            />
                            <PrimaryButton className="h-12 px-6">Get valuation</PrimaryButton>
                        </form>
                    </div>
                    <div className="relative">
                        <div className="overflow-hidden rounded-3xl shadow-lift">
                            <img
                                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80"
                                alt="Premium car"
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-6 -left-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-elegant">
                            <div className="text-xs text-slate-500">Avg payout time</div>
                            <div className="text-2xl font-bold text-gradient">2 hours</div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <h2 className="text-center text-3xl font-bold text-slate-900">Sell in 4 simple steps</h2>
                <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step, index) => (
                        <div key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card hover-lift">
                            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-white shadow-elegant">
                                <step.icon size={20} />
                            </div>
                            <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-orange-600">
                                Step {index + 1}
                            </div>
                            <h3 className="mt-2 text-lg font-semibold text-slate-900">{step.title}</h3>
                            <p className="mt-2 text-sm text-slate-600">{step.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 rounded-3xl bg-gradient-primary px-6 py-12 text-center text-white shadow-elegant">
                    <h2 className="text-3xl font-bold">Ready to sell?</h2>
                    <p className="mt-3 text-sm text-white/85">Get your free valuation in under 2 minutes.</p>
                    <div className="mt-6">
                        <Link
                            href="/sell-car"
                            className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900"
                        >
                            Start now
                        </Link>
                    </div>
                </div>
            </section>
        </GuestLayout>
    );
};

export default SellCarIndex;
