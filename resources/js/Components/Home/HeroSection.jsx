import React from 'react';
import PrimaryButton from '@/Components/Common/PrimaryButton';
import { Sparkles, Star } from 'lucide-react';

const stats = [
    { value: '50k+', label: 'Verified cars' },
    { value: '120k+', label: 'Happy customers' },
    { value: '4.8', label: 'Average rating', icon: Star },
];

const HeroSection = () => {
    return (
        <section className="relative -mt-20 overflow-hidden pb-20 pt-28 md:pt-36">
            <div className="absolute inset-0 -z-10">
                <img
                    src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=2000&q=80"
                    alt=""
                    className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-hero" />
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl text-white">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
                        <Sparkles size={14} className="text-orange-200" />
                        India's most trusted marketplace
                    </span>
                    <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">
                        Find your <span className="text-orange-200">perfect</span> used car
                    </h1>
                    <p className="mt-4 text-lg text-white/85">
                        Verified cars. Best prices. Hassle-free experience from search to keys in your hand.
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                        <PrimaryButton>Start searching</PrimaryButton>
                        <button className="rounded-xl border border-white/30 px-5 py-2.5 text-sm font-semibold text-white/90 transition hover:bg-white/10">
                            Sell your car
                        </button>
                    </div>
                </div>

                <div className="mt-10 grid max-w-3xl grid-cols-3 gap-3 md:gap-6">
                    {stats.map((item) => (
                        <div
                            key={item.label}
                            className="rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-white"
                        >
                            <div className="text-2xl font-bold">
                                {item.value}
                                {item.icon ? <item.icon size={18} className="ml-2 inline text-orange-200" /> : null}
                            </div>
                            <div className="mt-1 text-xs text-white/70">{item.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
