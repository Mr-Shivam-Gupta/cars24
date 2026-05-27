import React from 'react';
import { Link } from '@inertiajs/inertia-react';
import { CarFront } from 'lucide-react';

export default function Guest({ children }) {
    return (
        <div className="min-h-screen bg-gradient-soft px-4 py-12">
            <div className="mx-auto flex min-h-[80vh] max-w-5xl flex-col items-center justify-center">
                <Link href="/" className="mb-8 flex items-center gap-2">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-primary text-white shadow-elegant">
                        <CarFront size={20} />
                    </span>
                    <span className="text-2xl font-bold">
                        Cars<span className="text-gradient">24</span>
                    </span>
                </Link>

                <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                    {children}
                </div>
            </div>
        </div>
    );
}
