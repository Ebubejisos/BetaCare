import { useState } from 'react';
import { Link } from 'react-router';
import {
	GraduationCap,
	ShieldCheck,
	Truck,
	Lock,
	Star,
	ChevronRight,
	Pill,
	Leaf,
	Baby,
	Sparkles,
	UserRound,
	Plus,
	MessageCircle,
	Activity,
	HeartPulse,
	RefreshCw,
	Phone,
	MapPin,
	Clock,
	Mail,
	Award,
	ArrowRight,
	CheckCircle2,
} from 'lucide-react';
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '../components/ui/accordion';
import { categories, featuredProducts } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { WHATSAPP_URL, WhatsAppIcon } from '../components/Navbar';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

// --- Images ---
const HERO_PHARMACIST =
	'https://images.unsplash.com/photo-1580281657527-47f249e8f4df?w=900&h=1100&fit=crop&auto=format';
const COUNSELING_IMG =
	'https://images.unsplash.com/photo-1576091358783-a212ec293ff3?w=600&h=700&fit=crop&auto=format';
const PILLS_HERO =
	'https://images.unsplash.com/photo-1544991936-9464fa9919d2?w=800&h=600&fit=crop&auto=format';

const categoryIcons: Record<string, React.ElementType> = {
	'pain-relief': Pill,
	vitamins: Leaf,
	'baby-care': Baby,
	'skin-care': Sparkles,
	'personal-care': UserRound,
	'first-aid': Plus,
};

// ─── Hero ──────────────────────────────────────────────────────────────────
function Hero() {
	return (
		<section className='relative bg-primary overflow-hidden'>
			{/* Subtle grid texture */}
			<div
				className='absolute inset-0 opacity-[0.04]'
				style={{
					backgroundImage:
						'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
					backgroundSize: '40px 40px',
				}}
			/>

			<div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[88vh] items-center'>
					{/* Left — Copy */}
					<div className='py-20 lg:py-24 lg:pr-12'>
						{/* Pill badge */}
						<div className='inline-flex items-center gap-2 bg-white/10 border border-white/15 text-white/90 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide mb-8'>
							<Award className='w-3.5 h-3.5 text-accent' />
							GPhC Registered · Licensed Pharmacy
						</div>

						<h1
							className='text-white mb-6 leading-[1.05]'
							style={{
								fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
								fontSize: 'clamp(2.6rem, 5.5vw, 4.25rem)',
								fontWeight: 800,
								letterSpacing: '-0.03em',
							}}
						>
							Your Trusted
							<br />
							<span className='text-accent'>Online</span>
							<br />
							Pharmacy
						</h1>

						<p className='text-blue-200 text-lg leading-relaxed mb-10 max-w-md'>
							Genuine prescription and over-the-counter medications delivered to
							your door. Expert pharmacists on call — day or night.
						</p>

						<div className='flex flex-wrap gap-3 mb-12'>
							<Link
								to='/shop'
								className='inline-flex items-center gap-2 bg-white text-primary hover:bg-blue-50 px-7 py-3.5 rounded-full font-semibold text-sm transition-all shadow-md hover:shadow-lg'
							>
								Shop Now
								<ArrowRight className='w-4 h-4' />
							</Link>
							<a
								href={WHATSAPP_URL}
								target='_blank'
								rel='noopener noreferrer'
								className='inline-flex items-center gap-2 bg-[#22C55E] hover:bg-[#16a34a] text-white px-7 py-3.5 rounded-full font-semibold text-sm transition-all shadow-sm hover:shadow-md'
							>
								<WhatsAppIcon className='w-4 h-4' />
								Chat on WhatsApp
							</a>
						</div>

						{/* Stats row */}
						<div className='flex flex-wrap gap-x-8 gap-y-4'>
							{[
								{ value: '5,000+', label: 'Products' },
								{ value: '2,400+', label: 'Reviews' },
								{ value: '98%', label: 'Satisfaction' },
								{ value: 'Since 2015', label: 'Trusted' },
							].map(({ value, label }) => (
								<div key={label}>
									<p
										className='text-2xl font-bold text-white'
										style={{
											fontFamily:
												"'Bricolage Grotesque', system-ui, sans-serif",
										}}
									>
										{value}
									</p>
									<p className='text-xs text-blue-300 uppercase tracking-widest'>
										{label}
									</p>
								</div>
							))}
						</div>
					</div>

					{/* Right — Image */}
					<div className='hidden lg:flex items-end justify-center relative pt-12 self-stretch'>
						{/* Decorative ring */}
						<div className='absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full bg-white/5 -translate-x-8' />
						<div className='absolute bottom-0 right-0 w-[340px] h-[340px] rounded-full bg-accent/10 translate-x-4 -translate-y-8' />

						{/* Pharmacist image */}
						<div className='relative z-10 w-[380px] h-[520px] rounded-t-[200px] overflow-hidden border-4 border-white/10 shadow-2xl'>
							<ImageWithFallback
								src={HERO_PHARMACIST}
								alt='Licensed pharmacist ready to help'
								className='w-full h-full object-cover object-top'
							/>
							<div className='absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent' />
						</div>

						{/* Floating card */}
						<div className='absolute bottom-12 left-0 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 z-20 border border-border'>
							<div className='w-10 h-10 bg-secondary rounded-xl flex items-center justify-center'>
								<ShieldCheck className='w-5 h-5 text-primary' />
							</div>
							<div>
								<p className='text-xs font-bold text-foreground'>
									Genuine Medicines
								</p>
								<p className='text-[11px] text-muted-foreground'>
									Sourced from licensed suppliers
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Wave divider */}
			<div className='absolute bottom-0 left-0 right-0 h-16 overflow-hidden'>
				<svg
					viewBox='0 0 1440 64'
					className='absolute bottom-0 w-full'
					fill='white'
					preserveAspectRatio='none'
				>
					<path d='M0,32 C240,64 480,0 720,32 C960,64 1200,0 1440,32 L1440,64 L0,64 Z' />
				</svg>
			</div>
		</section>
	);
}

// ─── Trust Strip ────────────────────────────────────────────────────────────
function TrustStrip() {
	return (
		<section className='py-14 bg-white'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10'>
					{[
						{
							icon: GraduationCap,
							title: 'Licensed Pharmacists',
							desc: 'GPhC registered. Expert advice, always.',
							color: 'text-primary',
							bg: 'bg-secondary',
						},
						{
							icon: ShieldCheck,
							title: 'Genuine Medicines',
							desc: 'Sourced from licensed  distributors.',
							color: 'text-accent',
							bg: 'bg-teal-50',
						},
						{
							icon: Truck,
							title: 'Next-Day Delivery',
							desc: 'Free on orders over £25. Same-day locally.',
							color: 'text-[#22C55E]',
							bg: 'bg-green-50',
						},
						{
							icon: Lock,
							title: 'Secure & Private',
							desc: 'SSL encrypted. Your data stays yours.',
							color: 'text-purple-600',
							bg: 'bg-purple-50',
						},
					].map(({ icon: Icon, title, desc, color, bg }) => (
						<div key={title} className='flex flex-col gap-3'>
							<div
								className={`w-11 h-11 ${bg} rounded-xl flex items-center justify-center`}
							>
								<Icon className={`w-5 h-5 ${color}`} />
							</div>
							<div>
								<p
									className='font-bold text-foreground text-[15px] leading-tight'
									style={{
										fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
									}}
								>
									{title}
								</p>
								<p className='text-muted-foreground text-xs mt-1 leading-relaxed'>
									{desc}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

// ─── Categories ─────────────────────────────────────────────────────────────
function Categories() {
	return (
		<section className='py-20 bg-muted/40'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex items-end justify-between mb-10'>
					<div>
						<p className='text-xs font-semibold text-accent uppercase tracking-widest mb-2'>
							Browse by Range
						</p>
						<h2
							className='text-foreground'
							style={{
								fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
							}}
						>
							Shop Our Categories
						</h2>
					</div>
					<Link
						to='/shop'
						className='hidden sm:flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors'
					>
						View all <ChevronRight className='w-4 h-4' />
					</Link>
				</div>

				<div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4'>
					{categories.map((cat) => {
						const Icon = categoryIcons[cat.id] ?? Pill;
						return (
							<Link
								key={cat.id}
								to={`/shop?category=${cat.id}`}
								className='group relative overflow-hidden rounded-2xl aspect-[4/5] flex flex-col justify-end p-4 cursor-pointer'
							>
								{/* Gradient bg */}
								<div
									className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-90 group-hover:opacity-100 transition-opacity duration-300`}
								/>
								{/* Subtle pattern */}
								<div
									className='absolute inset-0 opacity-10'
									style={{
										backgroundImage:
											'radial-gradient(circle at 80% 20%, white 0%, transparent 50%)',
									}}
								/>
								{/* Icon */}
								<div className='absolute top-4 right-4 opacity-20 group-hover:opacity-30 transition-opacity'>
									<Icon className='w-10 h-10 text-white' strokeWidth={1} />
								</div>
								{/* Content */}
								<div className='relative z-10'>
									<div className='w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center mb-3 group-hover:bg-white/30 transition-colors'>
										<Icon className='w-4 h-4 text-white' strokeWidth={2} />
									</div>
									<p
										className='text-white font-bold text-[13px] leading-tight'
										style={{
											fontFamily:
												"'Bricolage Grotesque', system-ui, sans-serif",
										}}
									>
										{cat.name}
									</p>
									<p className='text-white/70 text-[11px] mt-0.5'>
										{cat.count} products
									</p>
								</div>
								{/* Hover arrow */}
								<div className='absolute bottom-4 right-4 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-200'>
									<ArrowRight className='w-3 h-3 text-white' />
								</div>
							</Link>
						);
					})}
				</div>
			</div>
		</section>
	);
}

// ─── Featured Products ───────────────────────────────────────────────────────
function FeaturedProducts() {
	return (
		<section className='py-20 bg-white'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex items-end justify-between mb-10'>
					<div>
						<p className='text-xs font-semibold text-accent uppercase tracking-widest mb-2'>
							Handpicked
						</p>
						<h2
							style={{
								fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
							}}
						>
							Featured Products
						</h2>
					</div>
					<Link
						to='/shop'
						className='hidden sm:flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors'
					>
						All products <ChevronRight className='w-4 h-4' />
					</Link>
				</div>

				<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5'>
					{featuredProducts.slice(0, 8).map((product) => (
						<ProductCard key={product.id} product={product} />
					))}
				</div>

				<div className='text-center mt-12'>
					<Link
						to='/shop'
						className='inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3.5 rounded-full font-semibold text-sm transition-all shadow-sm hover:shadow-md'
					>
						View All Products
						<ArrowRight className='w-4 h-4' />
					</Link>
				</div>
			</div>
		</section>
	);
}

// ─── Services ────────────────────────────────────────────────────────────────
function Services() {
	return (
		<section
			id='services'
			className='py-20 bg-primary relative overflow-hidden'
		>
			{/* Background decoration */}
			<div className='absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/3' />
			<div className='absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/3 -translate-x-1/4' />

			<div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
					{/* Copy */}
					<div>
						<p className='text-xs font-semibold text-accent uppercase tracking-widest mb-3'>
							Healthcare Services
						</p>
						<h2
							className='text-white mb-5 leading-tight'
							style={{
								fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
							}}
						>
							More Than a
							<br />
							Dispensary
						</h2>
						<p className='text-blue-200 leading-relaxed mb-8'>
							We offer a full range of healthcare services, both in-store and
							remotely. Our pharmacists are here to help you understand your
							health.
						</p>

						<div className='space-y-4'>
							{[
								{
									icon: MessageCircle,
									title: 'Medication Counseling',
									desc: 'Personalised one-on-one advice from a registered pharmacist.',
								},
								{
									icon: Activity,
									title: 'Blood Pressure Monitoring',
									desc: 'Free in-store checks with results explained by our team.',
								},
								{
									icon: HeartPulse,
									title: 'Health Screening',
									desc: 'Comprehensive cholesterol, diabetes risk, and BMI assessments.',
								},
								{
									icon: RefreshCw,
									title: 'Prescription Refills',
									desc: 'We liaise with your GP and notify you when your prescription is ready.',
								},
							].map(({ icon: Icon, title, desc }) => (
								<div key={title} className='flex items-start gap-4 group'>
									<div className='w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors'>
										<Icon className='w-4 h-4 text-accent' />
									</div>
									<div>
										<p
											className='font-bold text-white text-sm'
											style={{
												fontFamily:
													"'Bricolage Grotesque', system-ui, sans-serif",
											}}
										>
											{title}
										</p>
										<p className='text-blue-200 text-xs mt-0.5 leading-relaxed'>
											{desc}
										</p>
									</div>
								</div>
							))}
						</div>

						<a
							href={WHATSAPP_URL}
							target='_blank'
							rel='noopener noreferrer'
							className='inline-flex items-center gap-2 mt-8 bg-[#22C55E] hover:bg-[#16a34a] text-white px-6 py-3 rounded-full font-semibold text-sm transition-all shadow-sm'
						>
							<WhatsAppIcon className='w-4 h-4' />
							Book a Service
						</a>
					</div>

					{/* Image */}
					<div className='relative hidden lg:block'>
						<div className='w-full aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-2xl'>
							<ImageWithFallback
								src={COUNSELING_IMG}
								alt='Pharmacist providing consultation'
								className='w-full h-full object-cover'
							/>
							<div className='absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent' />
						</div>
						{/* Floating badge */}
						<div className='absolute -left-6 top-1/3 bg-white rounded-2xl shadow-xl p-4 max-w-[180px] border border-border'>
							<div className='flex gap-0.5 mb-2'>
								{[1, 2, 3, 4, 5].map((i) => (
									<Star
										key={i}
										className='w-3.5 h-3.5 fill-amber-400 text-amber-400'
									/>
								))}
							</div>
							<p className='text-foreground text-xs font-semibold leading-snug'>
								"Best pharmacy I've ever used. Staff are incredibly
								knowledgeable."
							</p>
							<p className='text-muted-foreground text-[10px] mt-1.5'>
								— Sarah M., verified patient
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

// ─── Testimonials ────────────────────────────────────────────────────────────
const testimonials = [
	{
		name: 'Sarah Mitchell',
		role: 'Regular Customer',
		initials: 'SM',
		rating: 5,
		review:
			"Absolutely brilliant. The staff always take time to explain my medications properly. Delivery is always next day and prices are very competitive. I wouldn't go anywhere else.",
		verified: true,
		date: '2 weeks ago',
	},
	{
		name: 'James Kellerman',
		role: 'NHS Patient',
		initials: 'JK',
		rating: 5,
		review:
			"The repeat prescription service is a lifesaver. They handle everything and send me a message when it's ready. Exceptional, seamless service from a team that genuinely cares.",
		verified: true,
		date: '1 month ago',
	},
	{
		name: 'Linda Patterson',
		role: 'Parent',
		initials: 'LP',
		rating: 5,
		review:
			"Brilliant selection of baby products and the pharmacist gave me brilliant advice about my daughter's eczema. The WhatsApp response was within minutes — truly outstanding.",
		verified: true,
		date: '3 weeks ago',
	},
];

function Testimonials() {
	return (
		<section className='py-20 bg-muted/40' id='about'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='text-center max-w-lg mx-auto mb-12'>
					<p className='text-xs font-semibold text-accent uppercase tracking-widest mb-2'>
						Trusted by Thousands
					</p>
					<h2
						style={{
							fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
						}}
					>
						What Our Patients Say
					</h2>
					<div className='flex items-center justify-center gap-2 mt-4'>
						<div className='flex'>
							{[1, 2, 3, 4, 5].map((i) => (
								<Star
									key={i}
									className='w-4 h-4 fill-amber-400 text-amber-400'
								/>
							))}
						</div>
						<span className='text-sm text-muted-foreground'>
							4.9 / 5 from 2,400+ reviews
						</span>
					</div>
				</div>

				<div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
					{testimonials.map((t, i) => (
						<div
							key={t.name}
							className={`bg-card rounded-2xl p-6 border border-border flex flex-col gap-4 ${
								i === 1 ? 'md:-mt-4 md:mb-4 shadow-md' : ''
							}`}
						>
							<div className='flex gap-0.5'>
								{[1, 2, 3, 4, 5].map((j) => (
									<Star
										key={j}
										className={`w-4 h-4 ${j <= t.rating ? 'fill-amber-400 text-amber-400' : 'fill-gray-100 text-gray-200'}`}
									/>
								))}
							</div>
							<p className='text-foreground text-sm leading-relaxed flex-1'>
								"{t.review}"
							</p>
							<div className='flex items-center gap-3 pt-3 border-t border-border'>
								<div className='w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0'>
									{t.initials}
								</div>
								<div className='flex-1 min-w-0'>
									<p className='text-sm font-semibold text-foreground'>
										{t.name}
									</p>
									<p className='text-xs text-muted-foreground'>
										{t.role} · {t.date}
									</p>
								</div>
								{t.verified && (
									<CheckCircle2 className='w-4 h-4 text-[#22C55E] shrink-0' />
								)}
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
const faqs = [
	{
		q: 'Do you require a prescription for all medicines?',
		a: "No — many products are available over the counter (OTC) without a prescription. For prescription-only medicines (POMs), you'll need a valid  prescription. Our pharmacists can advise on whether a specific product requires one.",
	},
	{
		q: 'How quickly can you deliver my order?',
		a: 'We offer free next-day delivery on orders over £25. For orders under £25, standard delivery is £3.99 and takes 1–2 business days. Same-day local delivery is available for orders placed before 2pm — message us on WhatsApp to arrange this.',
	},
	{
		q: 'Are all your medicines genuine and licensed?',
		a: 'Absolutely. We are a GPhC-registered pharmacy and source 100% of our products directly from licensed  manufacturers, wholesalers, and distributors. Every medicine sold is licensed for sale in the Nigeria.',
	},
	{
		q: "Can I return medicines I've purchased?",
		a: 'For safety reasons, we cannot accept returns of medicines or medical products that have left our premises. If you received the wrong item or believe a product is faulty, contact us immediately and we will resolve it promptly.',
	},
	{
		q: 'Do you offer medication counseling?',
		a: 'Yes — our GPhC-registered pharmacists offer free medication counseling to all patients. Visit us in store, call, or chat via WhatsApp for advice about your medications, dosage, side effects, or interactions.',
	},
	{
		q: 'What payment methods do you accept?',
		a: 'We accept all major credit and debit cards (Visa, Mastercard, Amex), PayPal, Apple Pay, and Google Pay. For WhatsApp orders we can arrange bank transfer or card payment over the phone.',
	},
];

function FAQ() {
	return (
		<section className='py-20 bg-white'>
			<div className='max-w-2xl mx-auto px-4 sm:px-6'>
				<div className='text-center mb-12'>
					<p className='text-xs font-semibold text-accent uppercase tracking-widest mb-2'>
						Help & Info
					</p>
					<h2
						style={{
							fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
						}}
					>
						Frequently Asked Questions
					</h2>
				</div>

				<Accordion type='single' collapsible className='space-y-2.5'>
					{faqs.map((faq, i) => (
						<AccordionItem
							key={i}
							value={`q${i}`}
							className='border border-border rounded-2xl px-5 bg-card data-[state=open]:border-primary/30 data-[state=open]:bg-secondary/40 transition-all'
						>
							<AccordionTrigger className='text-sm font-semibold text-foreground py-4 hover:no-underline hover:text-primary text-left'>
								{faq.q}
							</AccordionTrigger>
							<AccordionContent className='text-sm text-muted-foreground leading-relaxed pb-4'>
								{faq.a}
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>

				<div className='mt-10 p-6 bg-muted/50 rounded-2xl border border-border text-center'>
					<p className='text-sm text-muted-foreground mb-4'>
						Still have a question? We're happy to help.
					</p>
					<div className='flex flex-wrap justify-center gap-3'>
						<a
							href='tel:+2342012345678'
							className='inline-flex items-center gap-1.5 border border-border text-foreground hover:bg-muted text-sm font-medium px-5 py-2.5 rounded-full transition-all'
						>
							<Phone className='w-3.5 h-3.5 text-primary' />
							Call Us
						</a>
						<a
							href={WHATSAPP_URL}
							target='_blank'
							rel='noopener noreferrer'
							className='inline-flex items-center gap-1.5 bg-[#22C55E] hover:bg-[#16a34a] text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all'
						>
							<WhatsAppIcon className='w-3.5 h-3.5' />
							WhatsApp Us
						</a>
					</div>
				</div>
			</div>
		</section>
	);
}

// ─── Contact ─────────────────────────────────────────────────────────────────
function Contact() {
	return (
		<section className='py-20 bg-muted/40' id='contact'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
					{/* Info */}
					<div>
						<p className='text-xs font-semibold text-accent uppercase tracking-widest mb-2'>
							Find Us
						</p>
						<h2
							className='mb-6'
							style={{
								fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
							}}
						>
							Get in Touch
						</h2>

						<div className='space-y-5 mb-8'>
							{[
								{
									Icon: MapPin,
									label: 'Address',
									value: '123 High Street, Lagos, EC1A 1AA, Nigeria',
									href: undefined,
									color: 'bg-secondary text-primary',
								},
								{
									Icon: Phone,
									label: 'Phone',
									value: '+234 20 1234 5678',
									href: 'tel:+2342012345678',
									color: 'bg-teal-50 text-accent',
								},
								{
									Icon: Mail,
									label: 'Email',
									value: 'info@betacarerx.co.ng',
									href: 'mailto:info@betacarerx.co.ng',
									color: 'bg-purple-50 text-purple-600',
								},
								{
									Icon: Clock,
									label: 'Hours',
									value: 'Mon–Fri 9am–6pm · Sat 9am–5pm · Sun Closed',
									href: undefined,
									color: 'bg-green-50 text-[#22C55E]',
								},
							].map(({ Icon, label, value, href, color }) => (
								<div key={label} className='flex items-start gap-4'>
									<div
										className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center shrink-0`}
									>
										<Icon className='w-4 h-4' />
									</div>
									<div>
										<p className='text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-0.5'>
											{label}
										</p>
										{href ? (
											<a
												href={href}
												className='text-sm text-foreground hover:text-primary transition-colors font-medium'
											>
												{value}
											</a>
										) : (
											<p className='text-sm text-foreground font-medium'>
												{value}
											</p>
										)}
									</div>
								</div>
							))}
						</div>

						<a
							href={WHATSAPP_URL}
							target='_blank'
							rel='noopener noreferrer'
							className='inline-flex items-center gap-2.5 bg-[#22C55E] hover:bg-[#16a34a] text-white px-6 py-3.5 rounded-2xl font-semibold text-sm transition-all shadow-sm hover:shadow-md'
						>
							<WhatsAppIcon className='w-4 h-4' />
							Chat with Our Pharmacist
						</a>
					</div>

					{/* Map placeholder */}
					<div className='rounded-3xl overflow-hidden border border-border shadow-sm bg-secondary min-h-[380px] relative flex items-center justify-center'>
						<div
							className='absolute inset-0'
							style={{
								background:
									'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 40%, #93c5fd 100%)',
							}}
						/>
						{/* Grid lines */}
						<div
							className='absolute inset-0 opacity-20'
							style={{
								backgroundImage:
									'linear-gradient(#0F4C81 1px, transparent 1px), linear-gradient(90deg, #0F4C81 1px, transparent 1px)',
								backgroundSize: '32px 32px',
							}}
						/>
						<div className='relative z-10 text-center px-8'>
							<div className='w-14 h-14 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md border border-border'>
								<MapPin className='w-7 h-7 text-primary' />
							</div>
							<p
								className='text-primary font-bold text-xl mb-1'
								style={{
									fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
								}}
							>
								BetaCareRx Pharmacy
							</p>
							<p className='text-primary/70 text-sm mb-5'>
								123 High Street, Lagos EC1A 1AA
							</p>
							<a
								href='https://maps.google.com'
								target='_blank'
								rel='noopener noreferrer'
								className='inline-flex items-center gap-1.5 bg-primary text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-primary/90 transition-colors shadow-sm'
							>
								Get Directions
								<ArrowRight className='w-3.5 h-3.5' />
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export function LandingPage() {
	return (
		<div>
			<Hero />
			<TrustStrip />
			<Categories />
			<FeaturedProducts />
			<Services />
			<Testimonials />
			<FAQ />
			<Contact />
		</div>
	);
}
