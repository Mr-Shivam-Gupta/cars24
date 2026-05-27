import GuestLayout from '@/Layouts/GuestLayout';
import HeroSection from '@/Components/Home/HeroSection';
import SearchSection from '@/Components/Home/SearchSection';
import FeaturedCars from '@/Components/Home/FeaturedCars';
import WhyChooseUs from '@/Components/Home/WhyChooseUs';
import ServicesSection from '@/Components/Home/ServicesSection';
import Testimonials from '@/Components/Home/Testimonials';
import BrandsSection from '@/Components/Home/BrandsSection';
import FAQSection from '@/Components/Home/FAQSection';
import CTASection from '@/Components/Home/CTASection';

export default function Welcome() {
    return (
        <GuestLayout>
            <HeroSection />
            <SearchSection />
            <WhyChooseUs />
            <BrandsSection />
            <FeaturedCars />
            <ServicesSection />
            <Testimonials />
            <FAQSection />
            <CTASection />
        </GuestLayout>
    );
}
