import React from 'react';
import SectionHeading from '@/Components/Common/SectionHeading';

const brands = ['BMW', 'Audi', 'Mercedes', 'Hyundai', 'Honda', 'Toyota', 'Tata', 'Kia'];

const BrandsSection = () => {
    return (
        <section className="home-brands">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <SectionHeading title="Top brands" subtitle="Explore popular makes across every budget." />
                <div className="mt-8 flex flex-wrap gap-3">
                    {brands.map((brand) => (
                        <span
                            key={brand}
                            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
                        >
                            {brand}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BrandsSection;
