import React from 'react';

const SectionHeading = ({ title, subtitle, eyebrow }) => {
    return (
        <div className="section-heading">
            {eyebrow ? <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">{eyebrow}</p> : null}
            <h2 className="mt-2 text-3xl font-bold text-slate-900">{title}</h2>
            {subtitle ? <p className="mt-2 text-sm text-slate-600 max-w-xl">{subtitle}</p> : null}
        </div>
    );
};

export default SectionHeading;
