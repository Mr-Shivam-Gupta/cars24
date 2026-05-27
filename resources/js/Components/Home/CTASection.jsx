import React from 'react';
import PrimaryButton from '@/Components/Common/PrimaryButton';

const CTASection = () => {
    return (
        <section className="home-cta">
            <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
                <div className="rounded-3xl bg-gradient-primary px-6 py-12 text-center text-white shadow-elegant md:px-12">
                    <h2 className="text-3xl font-bold md:text-4xl">Ready to find your next car?</h2>
                    <p className="mt-3 text-sm text-white/85">Get started with a quick search or talk to an expert.</p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <PrimaryButton className="bg-white text-slate-900 shadow-glow">
                            Talk to an expert
                        </PrimaryButton>
                        <button className="rounded-xl border border-white/40 px-5 py-2.5 text-sm font-semibold text-white">
                            Browse inventory
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTASection;
