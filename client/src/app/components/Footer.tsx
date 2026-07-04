import { Link } from 'react-router';
import { Plus, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { WHATSAPP_URL, WhatsAppIcon } from './Navbar';

export function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className='bg-primary text-primary-foreground'>
			{/* Top band */}
			<div className='border-b border-white/10'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10'>
					<div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6'>
						<div className='flex items-start gap-4'>
							<div className='w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0'>
								<Plus className='w-5 h-5 text-white' strokeWidth={3} />
							</div>
							<div>
								<p
									className='font-bold text-xl text-white'
									style={{
										fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
									}}
								>
									BetaCare<span className='text-accent'>Rx</span>
								</p>
								<p className='text-sm text-blue-200 mt-0.5'>
									Your trusted licensed pharmacy
								</p>
							</div>
						</div>
						<a
							href={WHATSAPP_URL}
							target='_blank'
							rel='noopener noreferrer'
							className='flex items-center gap-2 bg-[#22C55E] hover:bg-[#16a34a] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm hover:shadow-md shrink-0'
						>
							<WhatsAppIcon className='w-4 h-4' />
							Chat with a Pharmacist
						</a>
					</div>
				</div>
			</div>

			{/* Main grid */}
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
				<div className='grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12'>
					{/* Company */}
					<div className='col-span-2 md:col-span-1'>
						<p className='text-xs font-semibold text-blue-300 uppercase tracking-widest mb-4'>
							Company
						</p>
						<ul className='space-y-3'>
							{[
								{ label: 'About Us', to: '/#about' },
								{ label: 'Our Services', to: '/#services' },
								{ label: 'Contact', to: '/#contact' },
								{ label: 'Careers', to: '/' },
								{ label: 'Press', to: '/' },
							].map(({ label, to }) => (
								<li key={label}>
									<Link
										to={to}
										className='text-sm text-blue-200 hover:text-white transition-colors'
									>
										{label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Shop */}
					<div>
						<p className='text-xs font-semibold text-blue-300 uppercase tracking-widest mb-4'>
							Shop
						</p>
						<ul className='space-y-3'>
							{[
								{ label: 'All Products', to: '/shop' },
								{ label: 'Pain Relief', to: '/shop?category=pain-relief' },
								{ label: 'Vitamins', to: '/shop?category=vitamins' },
								{ label: 'Skin Care', to: '/shop?category=skin-care' },
								{ label: 'Baby Care', to: '/shop?category=baby-care' },
								{ label: 'First Aid', to: '/shop?category=first-aid' },
							].map(({ label, to }) => (
								<li key={label}>
									<Link
										to={to}
										className='text-sm text-blue-200 hover:text-white transition-colors'
									>
										{label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Contact */}
					<div className='col-span-2 md:col-span-2'>
						<p className='text-xs font-semibold text-blue-300 uppercase tracking-widest mb-4'>
							Contact
						</p>
						<ul className='space-y-4'>
							<li className='flex gap-3'>
								<MapPin className='w-4 h-4 text-accent shrink-0 mt-0.5' />
								<span className='text-sm text-blue-200'>
									123 High Street, Lagos EC1A 1AA, Nigeria
								</span>
							</li>
							<li className='flex gap-3 items-center'>
								<Phone className='w-4 h-4 text-accent shrink-0' />
								<a
									href='tel:+2342012345678'
									className='text-sm text-blue-200 hover:text-white transition-colors'
								>
									+234 20 1234 5678
								</a>
							</li>
							<li className='flex gap-3 items-center'>
								<WhatsAppIcon className='w-4 h-4 text-[#22C55E] shrink-0' />
								<a
									href={WHATSAPP_URL}
									target='_blank'
									rel='noopener noreferrer'
									className='text-sm text-blue-200 hover:text-white transition-colors'
								>
									+234 7700 900123
								</a>
							</li>
							<li className='flex gap-3 items-center'>
								<Mail className='w-4 h-4 text-accent shrink-0' />
								<a
									href='mailto:info@betacarerx.co.ng'
									className='text-sm text-blue-200 hover:text-white transition-colors'
								>
									info@betacarerx.co.ng
								</a>
							</li>
							<li className='flex gap-3'>
								<Clock className='w-4 h-4 text-accent shrink-0 mt-0.5' />
								<div className='text-sm text-blue-200 space-y-0.5'>
									<p>Mon–Fri: 9:00am – 6:00pm</p>
									<p>Saturday: 9:00am – 5:00pm</p>
									<p>Sunday: Closed</p>
								</div>
							</li>
						</ul>
					</div>
				</div>
			</div>

			{/* Bottom bar */}
			<div className='border-t border-white/10'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3'>
					<p className='text-xs text-blue-300'>
						© {year} BetaCareRx Ltd. All rights reserved. Registered Pharmacy
						No. 1234567. GPhC regulated.
					</p>
					<div className='flex gap-5'>
						{['Privacy', 'Terms', 'Cookies'].map((item) => (
							<button
								key={item}
								className='text-xs text-blue-300 hover:text-white transition-colors'
							>
								{item}
							</button>
						))}
					</div>
				</div>
			</div>
		</footer>
	);
}
