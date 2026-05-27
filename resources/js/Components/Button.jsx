import React from 'react';

export default function Button({ type = 'submit', className = '', processing, children }) {
    return (
        <button
            type={type}
            className={
                `inline-flex items-center justify-center rounded-xl bg-gradient-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-white shadow-elegant transition hover:opacity-95 ${
                    processing && 'opacity-25'
                } ` + className
            }
            disabled={processing}
        >
            {children}
        </button>
    );
}
