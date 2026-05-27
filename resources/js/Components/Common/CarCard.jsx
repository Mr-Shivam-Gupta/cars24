import React from 'react';

const CarCard = ({ title, price, meta, image }) => {
    return (
        <div className="car-card overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card hover-lift">
            <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                {image ? (
                    <img src={image} alt={title} className="h-full w-full object-cover" loading="lazy" />
                ) : null}
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-orange-600">
                    Verified
                </span>
            </div>
            <div className="space-y-3 p-4">
                <div>
                    <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                    <p className="mt-1 text-xs text-slate-500">{meta}</p>
                </div>
                <div className="border-t border-slate-200 pt-3">
                    <div className="text-xl font-bold text-slate-900">{price}</div>
                    <div className="text-[11px] text-slate-500">EMI options available</div>
                </div>
            </div>
        </div>
    );
};

export default CarCard;
