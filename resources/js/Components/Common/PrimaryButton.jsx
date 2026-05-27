import React from 'react';

const PrimaryButton = ({ children, className = '', ...props }) => {
    return (
        <button
            type="button"
            className={`inline-flex items-center justify-center rounded-xl bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-white shadow-elegant transition hover:opacity-95 ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default PrimaryButton;
