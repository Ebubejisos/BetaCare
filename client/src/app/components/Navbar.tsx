import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { ShoppingBag, Menu, X, Plus, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const WHATSAPP_NUMBER = '447700900123';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

const navLinks = [
	{ href: '/', label: 'Home' },
	{ href: '/shop', label: 'Shop' },
	{ href: '/#services', label: 'Services' },
	{ href: '/#about', label: 'About' },
	{ href: '/#contact', label: 'Contact' },
];

export function WhatsAppIcon({ className }: { className?: string }) {
	return (
		<svg
			className={className}
			viewBox='0 0 24 24'
			fill='currentColor'
			aria-hidden='true'
		>
			<path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z' />
		</svg>
	);
}

export function Navbar() {
	const { cartCount, setIsOpen } = useCart();
	const location = useLocation();
	const [mobileOpen, setMobileOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const handler = () => setScrolled(window.scrollY > 12);
		window.addEventListener('scroll', handler, { passive: true });
		return () => window.removeEventListener('scroll', handler);
	}, []);

	const isActive = (href: string) => {
		if (href === '/') return location.pathname === '/';
		const base = href.split('#')[0];
		return base !== '/' && location.pathname.startsWith(base);
	};

	return (
		<>
			<nav
				className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
					scrolled
						? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-border'
						: 'bg-white border-b border-border'
				}`}
			>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='flex items-center justify-between h-16'>
						{/* Logo */}
						<Link to='/' className='flex items-center gap-2.5 shrink-0 group'>
							<div className='w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-sm group-hover:bg-primary/90 transition-colors'>
								<Plus
									className='w-4 h-4 text-primary-foreground'
									strokeWidth={3}
								/>
							</div>
							<div className='leading-none'>
								<span
									className='text-primary font-bold text-lg tracking-tight'
									style={{
										fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
									}}
								>
									BetaCare<span className='text-accent'>Rx</span>
								</span>
								<div className='text-[10px] text-muted-foreground tracking-widest uppercase leading-none mt-0.5'>
									Licensed Pharmacy
								</div>
							</div>
						</Link>

						{/* Desktop nav */}
						<div className='hidden md:flex items-center gap-0.5'>
							{navLinks.map((link) => (
								<Link
									key={link.href}
									to={link.href}
									className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
										isActive(link.href)
											? 'text-primary bg-secondary'
											: 'text-muted-foreground hover:text-foreground hover:bg-muted'
									}`}
								>
									{link.label}
								</Link>
							))}
						</div>

						{/* Actions */}
						<div className='flex items-center gap-2'>
							<button
								onClick={() => setIsOpen(true)}
								aria-label={`Open cart${cartCount > 0 ? `, ${cartCount} items` : ''}`}
								className='relative p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all'
							>
								<ShoppingBag className='w-5 h-5' />
								{cartCount > 0 && (
									<span className='absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#22C55E] text-white text-[10px] font-bold flex items-center justify-center leading-none'>
										{cartCount > 9 ? '9+' : cartCount}
									</span>
								)}
							</button>

							<a
								href={WHATSAPP_URL}
								target='_blank'
								rel='noopener noreferrer'
								className='hidden sm:flex items-center gap-1.5 bg-[#22C55E] hover:bg-[#16a34a] text-white px-4 py-2 rounded-full text-sm font-medium transition-all shadow-sm hover:shadow-md'
							>
								<WhatsAppIcon className='w-3.5 h-3.5' />
								WhatsApp
							</a>

							<button
								onClick={() => setMobileOpen(!mobileOpen)}
								className='md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-all'
								aria-label='Toggle menu'
							>
								{mobileOpen ? (
									<X className='w-5 h-5' />
								) : (
									<Menu className='w-5 h-5' />
								)}
							</button>
						</div>
					</div>
				</div>
			</nav>

			{/* Mobile menu */}
			<div
				className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
					mobileOpen
						? 'opacity-100 pointer-events-auto'
						: 'opacity-0 pointer-events-none'
				}`}
			>
				<div
					className='absolute inset-0 bg-foreground/30 backdrop-blur-sm'
					onClick={() => setMobileOpen(false)}
				/>
				<div
					className={`absolute top-16 left-0 right-0 bg-white border-b border-border shadow-xl transition-transform duration-300 ${
						mobileOpen ? 'translate-y-0' : '-translate-y-4'
					}`}
				>
					<div className='max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1'>
						{navLinks.map((link) => (
							<Link
								key={link.href}
								to={link.href}
								onClick={() => setMobileOpen(false)}
								className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
									isActive(link.href)
										? 'text-primary bg-secondary'
										: 'text-foreground hover:bg-muted'
								}`}
							>
								{link.label}
								<ChevronRight className='w-4 h-4 opacity-40' />
							</Link>
						))}
						<div className='h-px bg-border my-2' />
						<a
							href={WHATSAPP_URL}
							target='_blank'
							rel='noopener noreferrer'
							onClick={() => setMobileOpen(false)}
							className='flex items-center justify-center gap-2 bg-[#22C55E] text-white px-4 py-3 rounded-xl font-medium'
						>
							<WhatsAppIcon className='w-4 h-4' />
							Chat on WhatsApp
						</a>
					</div>
				</div>
			</div>

			{/* Spacer */}
			<div className='h-16' />
		</>
	);
}
