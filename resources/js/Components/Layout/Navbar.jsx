import { useEffect, useState } from 'react';
import { Link } from '@inertiajs/inertia-react';
import { Menu, X, CarFront } from 'lucide-react';

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const navLinks = [
        { name: 'Buy Used Cars', href: '/cars' },
        { name: 'Sell Car', href: '/sell-car' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
    ];

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
                scrolled ? 'glass border-b border-slate-200/70 py-2' : 'bg-transparent py-4'
            }`}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link href="/" className="group flex items-center gap-2">
                    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-primary text-white shadow-elegant">
                        <CarFront size={20} />
                    </span>
                    <span className="text-xl font-bold tracking-tight">
                        Cars<span className="text-gradient">24</span>
                    </span>
                </Link>

                <nav className="hidden items-center gap-1 md:flex">
                    {navLinks.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="hidden items-center gap-3 md:flex">
                    <Link
                        href="/login"
                        className="rounded-xl px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                    >
                        Login
                    </Link>
                    <Link
                        href="/sell-car"
                        className="rounded-xl bg-gradient-primary px-5 py-2 text-sm font-semibold text-white shadow-elegant"
                    >
                        Sell Car
                    </Link>
                </div>

                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="rounded-lg p-2 text-slate-700 md:hidden"
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {mobileOpen && (
                <div className="md:hidden border-t border-slate-200/70 bg-white/95 backdrop-blur-xl animate-fade-in">
                    <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
                        {navLinks.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link
                            href="/login"
                            className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
                        >
                            Login
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}