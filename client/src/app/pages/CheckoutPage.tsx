import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import {
	ArrowLeft,
	User,
	Phone,
	Mail,
	MapPin,
	FileText,
	CheckCircle,
	ShieldCheck,
	Package,
	Check,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { WHATSAPP_NUMBER, WhatsAppIcon } from '../components/Navbar';

type FormData = {
	name: string;
	email: string;
	phone: string;
	address: string;
	city: string;
	postcode: string;
	notes: string;
};

const DELIVERY_THRESHOLD = 25;

function Field({
	label,
	icon: Icon,
	required,
	error,
	children,
}: {
	label: string;
	icon: React.ElementType;
	required?: boolean;
	error?: string;
	children: React.ReactNode;
}) {
	return (
		<div>
			<label className='flex items-center gap-1.5 text-xs font-semibold text-foreground uppercase tracking-wide mb-1.5'>
				<Icon className='w-3.5 h-3.5 text-muted-foreground' />
				{label}
				{required && <span className='text-red-500 ml-0.5'>*</span>}
			</label>
			{children}
			{error && <p className='text-red-500 text-xs mt-1'>{error}</p>}
		</div>
	);
}

export function CheckoutPage() {
	const { items, cartTotal, clearCart } = useCart();
	const navigate = useNavigate();

	const deliveryFee = cartTotal >= DELIVERY_THRESHOLD ? 0 : 3.99;
	const total = cartTotal + deliveryFee;

	const [form, setForm] = useState<FormData>({
		name: '',
		email: '',
		phone: '',
		address: '',
		city: '',
		postcode: '',
		notes: '',
	});
	const [errors, setErrors] = useState<Partial<FormData>>({});
	const [done, setDone] = useState(false);

	const set =
		(k: keyof FormData) =>
		(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
			setForm((f) => ({ ...f, [k]: e.target.value }));
			setErrors((e2) => ({ ...e2, [k]: undefined }));
		};

	const validate = () => {
		const errs: Partial<FormData> = {};
		if (!form.name.trim()) errs.name = 'Required';
		if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
			errs.email = 'Valid email required';
		if (!form.phone.trim()) errs.phone = 'Required';
		if (!form.address.trim()) errs.address = 'Required';
		if (!form.city.trim()) errs.city = 'Required';
		if (!form.postcode.trim()) errs.postcode = 'Required';
		return errs;
	};

	const handleCheckout = () => {
		const errs = validate();
		if (Object.keys(errs).length > 0) {
			setErrors(errs);
			document
				.getElementById('form-top')
				?.scrollIntoView({ behavior: 'smooth' });
			return;
		}
		const lines = items
			.map(
				(i) =>
					`• ${i.product.name} ×${i.quantity} = £${(i.product.price * i.quantity).toFixed(2)}`,
			)
			.join('\n');
		const msg = encodeURIComponent(
			`🛒 *New Order — BetaCareRx*\n\n` +
				`*Customer*\n` +
				`Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n` +
				`Address: ${form.address}, ${form.city} ${form.postcode}\n\n` +
				`*Items*\n${lines}\n\n` +
				`Subtotal: £${cartTotal.toFixed(2)}\n` +
				`Delivery: ${deliveryFee === 0 ? 'Free' : `£${deliveryFee.toFixed(2)}`}\n` +
				`*Total: £${total.toFixed(2)}*` +
				(form.notes ? `\n\nNotes: ${form.notes}` : ''),
		);
		window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
		setDone(true);
		clearCart();
		setTimeout(() => navigate('/'), 3500);
	};

	const inputCls = (k: keyof FormData) =>
		`w-full h-11 px-4 bg-card border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all ${
			errors[k] ? 'border-red-300 bg-red-50/30' : 'border-border'
		}`;

	if (items.length === 0 && !done) {
		return (
			<div className='min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4'>
				<p className='text-muted-foreground'>Your cart is empty.</p>
				<Link
					to='/shop'
					className='bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors'
				>
					Browse Shop
				</Link>
			</div>
		);
	}

	if (done) {
		return (
			<div className='min-h-[70vh] flex flex-col items-center justify-center gap-6 px-4 text-center'>
				<div className='w-20 h-20 bg-green-50 rounded-full border-4 border-[#22C55E]/20 flex items-center justify-center'>
					<CheckCircle className='w-10 h-10 text-[#22C55E]' />
				</div>
				<div>
					<h2
						className='mb-2'
						style={{
							fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
						}}
					>
						Order Sent!
					</h2>
					<p className='text-muted-foreground text-sm max-w-sm mx-auto'>
						Your order details have been sent to our WhatsApp. A pharmacist will
						confirm and arrange your delivery shortly.
					</p>
				</div>
				<p className='text-xs text-muted-foreground'>Redirecting to home…</p>
			</div>
		);
	}

	return (
		<div className='min-h-screen bg-background'>
			{/* Header */}
			<div className='bg-primary py-10 relative overflow-hidden'>
				<div
					className='absolute inset-0 opacity-[0.04]'
					style={{
						backgroundImage:
							'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
						backgroundSize: '40px 40px',
					}}
				/>
				<div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<h1
						className='text-primary-foreground'
						style={{
							fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
						}}
					>
						Checkout
					</h1>
					<p className='text-blue-200 text-sm mt-1'>
						Fill in your details and send your order via WhatsApp
					</p>
				</div>
			</div>

			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
				<Link
					to='/cart'
					className='flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-primary transition-colors mb-8'
				>
					<ArrowLeft className='w-3.5 h-3.5' /> Back to Cart
				</Link>

				{/* WhatsApp notice banner */}
				<div className='bg-green-50 border border-green-200 rounded-2xl p-4 flex gap-3 mb-8'>
					<WhatsAppIcon className='w-5 h-5 text-[#22C55E] shrink-0 mt-0.5' />
					<div>
						<p className='font-semibold text-green-800 text-sm'>
							WhatsApp Order Process
						</p>
						<p className='text-green-700 text-xs leading-relaxed mt-0.5'>
							Complete the form below, then click{' '}
							<strong>"Send Order via WhatsApp"</strong>. Your full cart and
							delivery details will be automatically composed and sent to our
							pharmacy number for confirmation.
						</p>
					</div>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
					{/* Form */}
					<div className='lg:col-span-2' id='form-top'>
						<div className='bg-card rounded-2xl border border-border p-6 space-y-6'>
							<h2
								className='font-bold text-foreground text-lg'
								style={{
									fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
								}}
							>
								Your Details
							</h2>

							<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
								<div className='sm:col-span-2'>
									<Field
										label='Full Name'
										icon={User}
										required
										error={errors.name}
									>
										<input
											type='text'
											placeholder='John Smith'
											value={form.name}
											onChange={set('name')}
											className={inputCls('name')}
										/>
									</Field>
								</div>
								<Field label='Email' icon={Mail} required error={errors.email}>
									<input
										type='email'
										placeholder='john@example.com'
										value={form.email}
										onChange={set('email')}
										className={inputCls('email')}
									/>
								</Field>
								<Field label='Phone' icon={Phone} required error={errors.phone}>
									<input
										type='tel'
										placeholder='+234 7700 900000'
										value={form.phone}
										onChange={set('phone')}
										className={inputCls('phone')}
									/>
								</Field>
							</div>

							<div className='border-t border-border pt-5'>
								<h3
									className='font-semibold text-foreground text-sm mb-4 flex items-center gap-1.5'
									style={{
										fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
									}}
								>
									<MapPin className='w-4 h-4 text-accent' /> Delivery Address
								</h3>
								<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
									<div className='sm:col-span-2'>
										<Field
											label='Street Address'
											icon={MapPin}
											required
											error={errors.address}
										>
											<input
												type='text'
												placeholder='123 High Street, Flat 4'
												value={form.address}
												onChange={set('address')}
												className={inputCls('address')}
											/>
										</Field>
									</div>
									<Field
										label='City'
										icon={MapPin}
										required
										error={errors.city}
									>
										<input
											type='text'
											placeholder='Lagos'
											value={form.city}
											onChange={set('city')}
											className={inputCls('city')}
										/>
									</Field>
									<Field
										label='Postcode'
										icon={MapPin}
										required
										error={errors.postcode}
									>
										<input
											type='text'
											placeholder='EC1A 1AA'
											value={form.postcode}
											onChange={set('postcode')}
											className={inputCls('postcode')}
										/>
									</Field>
								</div>
							</div>

							<div className='border-t border-border pt-5'>
								<Field
									label='Delivery Notes'
									icon={FileText}
									error={errors.notes}
								>
									<textarea
										placeholder='Access codes, delivery preferences, notes for the pharmacist…'
										value={form.notes}
										onChange={set('notes')}
										rows={3}
										className='w-full px-4 py-3 bg-card border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 resize-none transition-all'
									/>
								</Field>
							</div>
						</div>
					</div>

					{/* Sidebar summary */}
					<div>
						<div className='bg-card rounded-2xl border border-border p-5 sticky top-24'>
							<h2
								className='font-bold text-foreground text-lg mb-4 flex items-center gap-2'
								style={{
									fontFamily: "'Bricolage Grotesque', system-ui, sans-serif",
								}}
							>
								<Package className='w-5 h-5 text-primary' /> Order Summary
							</h2>

							{/* Items mini list */}
							<div className='space-y-3 mb-4 max-h-48 overflow-y-auto pr-1 scrollbar-none'>
								{items.map((item) => (
									<div key={item.product.id} className='flex gap-3'>
										<div className='w-10 h-10 rounded-xl overflow-hidden bg-muted border border-border shrink-0'>
											<ImageWithFallback
												src={item.product.image}
												alt={item.product.name}
												className='w-full h-full object-cover'
											/>
										</div>
										<div className='flex-1 min-w-0'>
											<p className='text-xs font-medium text-foreground line-clamp-1'>
												{item.product.name}
											</p>
											<p className='text-[11px] text-muted-foreground'>
												Qty: {item.quantity}
											</p>
										</div>
										<span className='text-xs font-semibold text-foreground shrink-0'>
											£{(item.product.price * item.quantity).toFixed(2)}
										</span>
									</div>
								))}
							</div>

							<div className='border-t border-border pt-4 space-y-2.5 mb-5'>
								<div className='flex justify-between text-sm'>
									<span className='text-muted-foreground'>Subtotal</span>
									<span className='font-medium'>£{cartTotal.toFixed(2)}</span>
								</div>
								<div className='flex justify-between text-sm'>
									<span className='text-muted-foreground'>Delivery</span>
									<span
										className={`font-medium ${deliveryFee === 0 ? 'text-[#22C55E]' : ''}`}
									>
										{deliveryFee === 0 ? 'Free' : `£${deliveryFee.toFixed(2)}`}
									</span>
								</div>
								<div className='flex justify-between font-bold pt-1 border-t border-border text-base'>
									<span>Total</span>
									<span
										className='text-primary'
										style={{
											fontFamily:
												"'Bricolage Grotesque', system-ui, sans-serif",
											fontSize: '1.25rem',
										}}
									>
										£{total.toFixed(2)}
									</span>
								</div>
							</div>

							<button
								onClick={handleCheckout}
								className='w-full flex items-center justify-center gap-2.5 bg-[#22C55E] hover:bg-[#16a34a] text-white py-4 rounded-xl font-bold text-sm transition-all shadow-sm hover:shadow-md'
							>
								<WhatsAppIcon className='w-5 h-5' />
								Send Order via WhatsApp
							</button>

							<p className='text-center text-muted-foreground text-[11px] mt-3 leading-relaxed'>
								Opens WhatsApp with your order pre-filled. A pharmacist confirms
								within minutes.
							</p>

							<div className='mt-4 pt-4 border-t border-border space-y-2'>
								{[
									{
										icon: ShieldCheck,
										text: 'Secure & private',
										color: 'text-primary',
									},
									{
										icon: Check,
										text: 'GPhC licensed pharmacy',
										color: 'text-[#22C55E]',
									},
								].map(({ icon: Icon, text, color }) => (
									<div
										key={text}
										className='flex items-center gap-2 text-xs text-muted-foreground'
									>
										<Icon
											className={`w-3.5 h-3.5 ${color} shrink-0`}
											strokeWidth={2.5}
										/>
										{text}
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
