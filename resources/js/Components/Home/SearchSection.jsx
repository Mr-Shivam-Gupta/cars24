import React from 'react';
import SectionHeading from '@/Components/Common/SectionHeading';
import PrimaryButton from '@/Components/Common/PrimaryButton';

const SearchSection = () => {
    return (
        <section className="home-search">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-card backdrop-blur">
                    <SectionHeading
                        eyebrow="Quick search"
                        title="Search by model, budget, or location"
                        subtitle="Start with quick filters and narrow it down fast."
                    />
                    <div className="mt-6 grid gap-3 md:grid-cols-5">
                        <input
                            type="text"
                            placeholder="Brand"
                            className="h-12 rounded-xl border border-slate-200 px-4 text-sm"
                        />
                        <input
                            type="text"
                            placeholder="Budget"
                            className="h-12 rounded-xl border border-slate-200 px-4 text-sm"
                        />
                        <input
                            type="text"
                            placeholder="Fuel"
                            className="h-12 rounded-xl border border-slate-200 px-4 text-sm"
                        />
                        <input
                            type="text"
                            placeholder="Transmission"
                            className="h-12 rounded-xl border border-slate-200 px-4 text-sm"
                        />
                        <PrimaryButton className="h-12">Search cars</PrimaryButton>
                    </div>
                    <p className="mt-4 text-xs text-slate-500">
                        Free inspection report • Transparent pricing • Secure payments
                    </p>
                </div>
            </div>
        </section>
    );
};

export default SearchSection;
