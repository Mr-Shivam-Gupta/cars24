import React from 'react';
import SectionHeading from '@/Components/Common/SectionHeading';

const faqs = [
    {
        q: 'How are cars verified?',
        a: 'Every car goes through a 200-point inspection including engine, body, interior, and documents.',
    },
    {
        q: 'Can I get a refund?',
        a: 'Yes, we offer a 5-day money-back guarantee on every car purchase.',
    },
    {
        q: 'How does selling work?',
        a: 'Submit details, schedule a free home inspection, get the best offer, and receive instant payment.',
    },
];

const FAQSection = () => {
    return (
        <section className="home-faq">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <SectionHeading title="Frequently asked questions" subtitle="Everything you need to know." />
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                    {faqs.map((item) => (
                        <div key={item.q} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                            <h3 className="text-sm font-semibold text-slate-900">{item.q}</h3>
                            <p className="mt-2 text-sm text-slate-600">{item.a}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
