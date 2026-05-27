import { Link } from '@inertiajs/inertia-react';
import { CarFront, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="mt-24 border-t border-slate-200 bg-gradient-soft">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-4">
                <div>
                    <Link href="/" className="flex items-center gap-2">
                        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-white">
                            <CarFront size={18} />
                        </span>
                        <span className="text-xl font-bold">
                            Cars<span className="text-gradient">24</span>
                        </span>
                    </Link>
                    <p className="mt-4 max-w-xs text-sm text-slate-600">
                        India's trusted premium used-car marketplace. Verified cars, best prices, hassle-free.
                    </p>
                    <div className="mt-5 flex gap-3 text-slate-500">
                        <a className="hover:text-slate-900" href="#" aria-label="Instagram">
                            <Instagram size={16} />
                        </a>
                        <a className="hover:text-slate-900" href="#" aria-label="Twitter">
                            <Twitter size={16} />
                        </a>
                        <a className="hover:text-slate-900" href="#" aria-label="Facebook">
                            <Facebook size={16} />
                        </a>
                        <a className="hover:text-slate-900" href="#" aria-label="YouTube">
                            <Youtube size={16} />
                        </a>
                    </div>
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-slate-900">Buy</h4>
                    <ul className="mt-4 space-y-2 text-sm text-slate-600">
                        <li>
                            <Link href="/cars">Browse all cars</Link>
                        </li>
                        <li>
                            <Link href="/cars">BMW</Link>
                        </li>
                        <li>
                            <Link href="/cars">Audi</Link>
                        </li>
                        <li>
                            <Link href="/cars">Mercedes</Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-slate-900">Sell</h4>
                    <ul className="mt-4 space-y-2 text-sm text-slate-600">
                        <li>
                            <Link href="/sell-car">Sell your car</Link>
                        </li>
                        <li>
                            <Link href="/sell-car">Get free valuation</Link>
                        </li>
                        <li>
                            <Link href="/dashboard">Track requests</Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-slate-900">Company</h4>
                    <ul className="mt-4 space-y-2 text-sm text-slate-600">
                        <li>
                            <Link href="/about">About</Link>
                        </li>
                        <li>
                            <Link href="/contact">Contact</Link>
                        </li>
                        <li>
                            <a href="#">Privacy</a>
                        </li>
                        <li>
                            <a href="#">Terms</a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-slate-200">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-slate-500">
                    <p>© {new Date().getFullYear()} Cars24. All rights reserved.</p>
                    <p>Made with care in India.</p>
                </div>
            </div>
        </footer>
    );
}