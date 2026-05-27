import React from 'react';
import Authenticated from '@/Layouts/Authenticated';
import { Head } from '@inertiajs/inertia-react';

export default function Dashboard(props) {
    return (
        <Authenticated
            auth={props.auth}
            errors={props.errors}
            header={<h2 className="font-semibold text-xl text-slate-800 leading-tight">Dashboard</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                        <h3 className="text-lg font-semibold text-slate-900">Welcome back</h3>
                        <p className="mt-2 text-sm text-slate-600">Your dashboard will show saved cars and activity.</p>
                    </div>
                </div>
            </div>
        </Authenticated>
    );
}
