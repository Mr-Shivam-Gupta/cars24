import React from 'react';
import { Link } from '@inertiajs/inertia-react';

const MobileMenu = ({ onClose }) => {
	return (
		<div className="mobile-menu">
			<div className="container py-4">
				<div className="flex items-center justify-between">
					<span className="text-lg font-semibold">Menu</span>
					<button type="button" onClick={onClose} className="text-sm">
						Close
					</button>
				</div>
				<div className="mt-4 flex flex-col gap-3">
					<Link href="/cars" className="text-sm text-gray-700">
						Cars
					</Link>
					<Link href="/sell-car" className="text-sm text-gray-700">
						Sell Car
					</Link>
					<Link href="/about" className="text-sm text-gray-700">
						About
					</Link>
					<Link href="/contact" className="text-sm text-gray-700">
						Contact
					</Link>
				</div>
			</div>
		</div>
	);
};

export default MobileMenu;
