import React from 'react';
import { Head } from '@inertiajs/inertia-react';
import GuestLayout from '@/Layouts/GuestLayout';
import SectionHeading from '@/Components/Common/SectionHeading';
import PrimaryButton from '@/Components/Common/PrimaryButton';

const Contact = () => {
    return (
        <GuestLayout>
            <Head title="Contact" />
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <SectionHeading
                    eyebrow="Contact"
                    title="We are here to help"
                    subtitle="Reach out for support, partnerships, or dealer onboarding."
                />
                <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                    <form className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <input
                                type="text"
                                placeholder="Name"
                                className="h-11 rounded-xl border border-slate-200 px-4 text-sm"
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                className="h-11 rounded-xl border border-slate-200 px-4 text-sm"
                            />
                        </div>
                        <input
                            type="text"
                            placeholder="Subject"
                            className="mt-4 h-11 w-full rounded-xl border border-slate-200 px-4 text-sm"
                        />
                        <textarea
                            rows="5"
                            placeholder="Your message"
                            className="mt-4 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm"
                        />
                        <div className="mt-4">
                            <PrimaryButton>Send message</PrimaryButton>
                        </div>
                    </form>

                    <div className="rounded-2xl border border-slate-200 bg-gradient-soft p-6 shadow-card">
                        <h3 className="text-lg font-semibold text-slate-900">Contact details</h3>
                        <p className="mt-2 text-sm text-slate-600">Raipur, Chhattisgarh</p>
                        <p className="mt-2 text-sm text-slate-600">support@cars24.com</p>
                        <p className="mt-2 text-sm text-slate-600">+91 98765 43210</p>
                        <div className="mt-6 rounded-xl bg-white p-4 text-sm text-slate-600">
                            Support hours: Mon-Sat, 9 AM - 8 PM
                        </div>
                    </div>
                </div>
            </section>
        </GuestLayout>
    );
};

export default Contact;
