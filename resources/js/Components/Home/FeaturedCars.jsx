import React from 'react';
import SectionHeading from '@/Components/Common/SectionHeading';
import CarCard from '@/Components/Common/CarCard';

const cars = [
    {
        title: '2021 BMW 3 Series 320d',
        price: '₹ 28.9L',
        meta: '18,200 km • Diesel • Automatic',
        image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80',
    },
    {
        title: '2022 Hyundai Creta SX',
        price: '₹ 16.9L',
        meta: '14,200 km • Diesel • Automatic',
        image: 'https://images.unsplash.com/photo-1493238792000-8113da705763?w=900&q=80',
    },
    {
        title: '2020 Honda City ZX',
        price: '₹ 11.8L',
        meta: '24,900 km • Petrol • Automatic',
        image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=900&q=80',
    },
];

const FeaturedCars = () => {
    return (
        <section className="home-featured">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <SectionHeading
                    eyebrow="Hand-picked"
                    title="Featured used cars"
                    subtitle="Premium pre-owned cars, fully inspected and ready to drive."
                />
                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {cars.map((car) => (
                        <CarCard key={car.title} {...car} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedCars;
