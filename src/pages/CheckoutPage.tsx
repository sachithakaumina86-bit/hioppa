import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductImage } from '../components/ProductImage';
import { COMPANY_INFO } from '../constants/company';
import { useStore } from '../context/StoreContext';
import { orderService } from '../services/orderService';
import { paymentService } from '../services/paymentService';
import { Order, PaymentMethod } from '../types/ecommerce';
import { formatLkr } from '../utils/formatters';

const SRI_LANKA_PROVINCES = [
  'Western Province',
  'Central Province',
  'Southern Province',
  'North Western Province',
  'Sabaragamuwa Province',
  'Uva Province',
  'North Central Province',
  'Eastern Province',
  'Northern Province',
];

const SRI_LANKA_DISTRICTS = [
  'Colombo',
  'Gampaha',
  'Kalutara',
  'Kandy',
  'Matale',
  'Nuwara Eliya',
  'Galle',
  'Matara',
  'Hambantota',
  'Kurunegala',
  'Puttalam',
  'Ratnapura',
  'Kegalle',
  'Badulla',
  'Monaragala',
  'Anuradhapura',
  'Polonnaruwa',
  'Batticaloa',
  'Ampara',
  'Trincomalee',
  'Jaffna',
  'Kilinochchi',
  'Mannar',
  'Vavuniya',
  'Mullaitivu',
];

export function CheckoutPage() {
  const { cartSummary, customer, clearCart, showToast } = useStore();
  const defaultAddress = customer?.addresses.find((a) => a.isDefault) || customer?.addresses[0];
  const paymentOptions = paymentService.getPaymentOptions();

  const [fullName, setFullName] = useState(defaultAddress?.fullName || customer?.fullName || '');
  const [email, setEmail] = useState(customer?.email || '');
  const [mobile, setMobile] = useState(defaultAddress?.phone || customer?.mobile || '');
  const [streetAddress, setStreetAddress] = useState(defaultAddress?.streetAddress || '');
  const [city, setCity] = useState(defaultAddress?.city || '');
  const [district, setDistrict] = useState(defaultAddress?.district || 'Colombo');
  const [province, setProvince] = useState(defaultAddress?.province || 'Western Province');
  const [postalCode, setPostalCode] = useState(defaultAddress?.postalCode || '');
  const [instructions, setInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!email.trim() || !email.includes('@')) nextErrors.email = 'Please enter a valid email address.';
    if (!mobile.trim() || mobile.trim().length < 9) {
      nextErrors.mobile = 'Please enter a valid Sri Lankan or international phone number.';
    }
    if (!streetAddress.trim()) nextErrors.streetAddress = 'Please enter your street address.';
    if (!city.trim()) nextErrors.city = 'Please enter your city or town.';
    if (!postalCode.trim()) nextErrors.postalCode = 'Please enter your postal code.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartSummary.items.length === 0) return;
    if (!validate()) {
      showToast('Missing Details', 'Please check the highlighted delivery fields.', 'error');
      return;
    }

    const created = orderService.createDemoOrder({
      cartSummary,
      paymentMethod,
      customer: {
        fullName: fullName.trim(),
        email: email.trim(),
        mobile: mobile.trim(),
      },
      delivery: {
        streetAddress: streetAddress.trim(),
        city: city.trim(),
        district,
        province,
        postalCode: postalCode.trim(),
        instructions: instructions.trim() || undefined,
      },
    });

    clearCart();
    setConfirmedOrder(created);
    showToast('Order Recorded', `Reference ${created.orderNumber} saved in Demo Order History.`);
  };

  if (confirmedOrder) {
    return (
      <div className="bg-surface min-h-[75vh] py-12">
        <div className="max-w-3xl mx-auto px-gutter">
          <div className="bg-surface-container-lowest rounded-3xl p-8 sm:p-10 shadow-[0_12px_36px_rgba(7,27,56,0.08)] space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[30px]">check_circle</span>
              </div>
              <div className="space-y-1">
                <span className="inline-block px-3 py-0.5 rounded-full bg-primary-container text-on-primary font-label-sm font-bold uppercase tracking-wider">
                  Demo / Preview Order Recorded
                </span>
                <h1 className="font-headline-lg text-primary-container font-extrabold">
                  Order Reference: {confirmedOrder.orderNumber}
                </h1>
                <p className="font-body-md text-on-surface-variant">
                  Thank you, <strong>{confirmedOrder.customer.fullName}</strong>. Your order
                  preview has been saved locally so you can inspect and track it in your account
                  order history.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-surface-container-low p-4 border border-outline-variant/20 font-body-sm text-on-surface-variant space-y-1">
              <p className="font-bold text-on-surface">Important Notice</p>
              <p>
                {confirmedOrder.paymentMethod === 'card-demo'
                  ? 'Card Payment is in Demo Test Mode only — no card was charged and no live payment gateway transaction occurred.'
                  : confirmedOrder.paymentMethod === 'bank-transfer'
                    ? `To confirm a real order via bank transfer, please send your order summary to our official WhatsApp (${COMPANY_INFO.contacts.whatsappDisplay}).`
                    : `To finalize Cash on Delivery dispatch outside demo preview mode, confirm with our team on WhatsApp (${COMPANY_INFO.contacts.whatsappDisplay}).`}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-body-sm">
              <div className="rounded-2xl bg-surface-container-low p-4 space-y-1">
                <span className="font-label-sm uppercase tracking-wider text-secondary font-bold block">
                  Delivery Destination
                </span>
                <p className="font-bold text-on-surface">{confirmedOrder.customer.fullName}</p>
                <p>{confirmedOrder.delivery.streetAddress}</p>
                <p>
                  {confirmedOrder.delivery.city}, {confirmedOrder.delivery.district}
                </p>
                <p>
                  {confirmedOrder.delivery.province} {confirmedOrder.delivery.postalCode}
                </p>
                <p>{confirmedOrder.customer.mobile}</p>
              </div>

              <div className="rounded-2xl bg-surface-container-low p-4 space-y-1">
                <span className="font-label-sm uppercase tracking-wider text-secondary font-bold block">
                  Payment &amp; Totals
                </span>
                <p>
                  Method:{' '}
                  <strong className="text-on-surface">
                    {confirmedOrder.paymentMethod === 'cod'
                      ? 'Cash on Delivery'
                      : confirmedOrder.paymentMethod === 'bank-transfer'
                        ? 'Direct Bank Transfer'
                        : 'Online Card (Demo Test)'}
                  </strong>
                </p>
                <p>
                  Status: <strong className="text-on-surface">{confirmedOrder.paymentStatus}</strong>
                </p>
                <p className="tabular-nums">
                  Subtotal: {formatLkr(confirmedOrder.subtotalLkr)}
                </p>
                <p className="tabular-nums">
                  Delivery:{' '}
                  {confirmedOrder.deliveryChargeLkr === 0
                    ? 'FREE'
                    : formatLkr(confirmedOrder.deliveryChargeLkr)}
                </p>
                <p className="font-headline-sm text-primary-container font-extrabold pt-1 tabular-nums">
                  Total: {formatLkr(confirmedOrder.totalLkr)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/account/orders"
                className="px-6 py-3 rounded-full bg-primary-container text-on-primary font-label-lg font-bold hover:bg-secondary transition-colors"
              >
                Track in Order History
              </Link>
              <Link
                to="/shop"
                className="px-6 py-3 rounded-full bg-surface-container-low text-on-surface font-label-lg font-semibold hover:bg-surface-container transition-colors"
              >
                Continue Shopping
              </Link>
              <a
                href={`${COMPANY_INFO.contacts.whatsappLink}?text=${encodeURIComponent(
                  `Hi HI OPPA! I placed demo order ${confirmedOrder.orderNumber} totaling ${formatLkr(confirmedOrder.totalLkr)}.`,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-full border border-secondary text-secondary font-label-lg font-bold hover:bg-secondary hover:text-on-secondary transition-colors"
              >
                Confirm via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-[75vh] py-10">
      <div className="max-w-7xl mx-auto px-gutter space-y-8">
        <nav className="flex items-center gap-2 font-body-sm text-on-surface-variant" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-secondary transition-colors">
            Home
          </Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <Link to="/cart" className="hover:text-secondary transition-colors">
            Cart
          </Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-on-surface font-semibold">Checkout</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-outline-variant/20 pb-5">
          <div>
            <span className="font-label-sm uppercase tracking-widest text-secondary font-bold">
              ISLANDWIDE SRI LANKA DISPATCH
            </span>
            <h1 className="font-headline-lg text-primary-container font-extrabold mt-1">
              Checkout &amp; Delivery Details
            </h1>
          </div>
          <div className="px-4 py-2 rounded-full bg-secondary-fixed/70 text-on-secondary-fixed font-label-sm font-bold">
            Storefront Demo Mode — Orders Save Locally Without Live Card Charges
          </div>
        </div>

        {cartSummary.items.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-3xl p-12 text-center max-w-xl mx-auto space-y-4 shadow-[0_8px_24px_rgba(7,27,56,0.04)]">
            <span className="material-symbols-outlined text-[42px] text-primary-container">
              shopping_bag
            </span>
            <h2 className="font-headline-md text-primary-container font-bold">
              Your cart is empty
            </h2>
            <p className="font-body-md text-on-surface-variant">
              Add items to your bag before proceeding to checkout.
            </p>
            <Link
              to="/shop"
              className="inline-block px-7 py-3 rounded-full bg-primary-container text-on-primary font-label-lg font-bold hover:bg-secondary transition-colors"
            >
              Browse Catalog
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Form */}
            <div className="lg:col-span-7 space-y-6">
              {/* Customer Details */}
              <section className="bg-surface-container-lowest rounded-3xl p-6 sm:p-7 shadow-[0_4px_20px_rgba(7,27,56,0.04)] space-y-5">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-primary-container text-on-primary font-label-md font-bold flex items-center justify-center">
                    1
                  </span>
                  <h2 className="font-headline-sm text-primary-container font-bold">
                    Customer Details
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block font-label-md font-semibold text-on-surface mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Dilshan Perera"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                    {errors.fullName && (
                      <p className="font-body-sm text-error mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-label-md font-semibold text-on-surface mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                    {errors.email && <p className="font-body-sm text-error mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block font-label-md font-semibold text-on-surface mb-1.5">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="+94 77 123 4567"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                    {errors.mobile && (
                      <p className="font-body-sm text-error mt-1">{errors.mobile}</p>
                    )}
                  </div>
                </div>
              </section>

              {/* Delivery Details */}
              <section className="bg-surface-container-lowest rounded-3xl p-6 sm:p-7 shadow-[0_4px_20px_rgba(7,27,56,0.04)] space-y-5">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-primary-container text-on-primary font-label-md font-bold flex items-center justify-center">
                    2
                  </span>
                  <h2 className="font-headline-sm text-primary-container font-bold">
                    Delivery Address (Sri Lanka)
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block font-label-md font-semibold text-on-surface mb-1.5">
                      Street Address &amp; House / Apartment No *
                    </label>
                    <input
                      type="text"
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      placeholder="No. 42, Galle Road, Dehiwala"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                    {errors.streetAddress && (
                      <p className="font-body-sm text-error mt-1">{errors.streetAddress}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-label-md font-semibold text-on-surface mb-1.5">
                      City / Town *
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Colombo 05"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                    {errors.city && <p className="font-body-sm text-error mt-1">{errors.city}</p>}
                  </div>

                  <div>
                    <label className="block font-label-md font-semibold text-on-surface mb-1.5">
                      Postal Code *
                    </label>
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="00500"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                    {errors.postalCode && (
                      <p className="font-body-sm text-error mt-1">{errors.postalCode}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-label-md font-semibold text-on-surface mb-1.5">
                      District
                    </label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    >
                      {SRI_LANKA_DISTRICTS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-label-md font-semibold text-on-surface mb-1.5">
                      Province
                    </label>
                    <select
                      value={province}
                      onChange={(e) => setProvince(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    >
                      {SRI_LANKA_PROVINCES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-label-md font-semibold text-on-surface mb-1.5">
                      Delivery Instructions (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      placeholder="Landmark, preferred delivery window, or gate instructions..."
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                </div>
              </section>

              {/* Payment Options */}
              <section className="bg-surface-container-lowest rounded-3xl p-6 sm:p-7 shadow-[0_4px_20px_rgba(7,27,56,0.04)] space-y-5">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-primary-container text-on-primary font-label-md font-bold flex items-center justify-center">
                    3
                  </span>
                  <h2 className="font-headline-sm text-primary-container font-bold">
                    Payment Method
                  </h2>
                </div>

                <div className="space-y-3">
                  {paymentOptions.map((option) => {
                    const selected = paymentMethod === option.id;
                    return (
                      <label
                        key={option.id}
                        className={`flex items-start gap-3.5 p-4 rounded-2xl border transition-all cursor-pointer ${
                          selected
                            ? 'border-secondary bg-secondary-fixed/20'
                            : 'border-outline-variant/30 bg-surface-container-low/50 hover:border-outline-variant'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={option.id}
                          checked={selected}
                          onChange={() => setPaymentMethod(option.id)}
                          className="mt-1 accent-secondary"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-label-lg font-bold text-primary-container">
                              {option.title}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm font-bold">
                              {option.badge}
                            </span>
                          </div>
                          <p className="font-body-sm text-on-surface-variant mt-1">
                            {option.subtitle}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </section>
            </div>

            {/* Right Summary */}
            <aside className="lg:col-span-5 bg-surface-container-lowest rounded-3xl p-6 sm:p-7 shadow-[0_8px_28px_rgba(7,27,56,0.06)] space-y-5 sticky top-40">
              <h2 className="font-headline-sm text-primary-container font-extrabold border-b border-outline-variant/20 pb-3">
                Order Summary ({cartSummary.totalQuantity} items)
              </h2>

              <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                {cartSummary.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId || 'default'}`}
                    className="flex items-center gap-3 pb-3 border-b border-outline-variant/10 last:border-b-0"
                  >
                    <div className="w-14 h-14 rounded-xl bg-surface-container-low p-1.5 shrink-0 overflow-hidden">
                      <ProductImage
                        src={item.product.images[0]}
                        alt={item.product.name}
                        brand={item.product.brand}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-label-md font-bold text-primary-container truncate">
                        {item.product.name}
                      </p>
                      <p className="font-body-sm text-on-surface-variant">
                        Qty {item.quantity}
                        {item.variantLabel ? ` • ${item.variantLabel}` : ''}
                      </p>
                    </div>
                    <span className="font-label-md font-bold text-primary-container tabular-nums shrink-0">
                      {formatLkr(item.lineTotal)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 border-t border-outline-variant/20 pt-4 font-body-md">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="font-bold text-on-surface tabular-nums">
                    {formatLkr(cartSummary.subtotalLkr)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Islandwide Delivery</span>
                  <span className="font-bold text-on-surface tabular-nums">
                    {cartSummary.deliveryChargeLkr === 0
                      ? 'FREE'
                      : formatLkr(cartSummary.deliveryChargeLkr)}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-outline-variant/20">
                  <span className="font-headline-sm text-primary-container font-bold">Total</span>
                  <span className="font-headline-md text-primary-container font-extrabold tabular-nums">
                    {formatLkr(cartSummary.totalLkr)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-full bg-primary-container text-on-primary font-label-lg font-bold hover:bg-secondary transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">lock</span>
                <span>
                  {paymentMethod === 'card-demo'
                    ? 'Submit Demo Test Order'
                    : 'Place Order Preview'}
                </span>
              </button>

              <p className="font-body-sm text-on-surface-variant text-center">
                By placing this order, you agree to HI OPPA&apos;s{' '}
                <Link to="/about#terms-conditions" className="text-secondary hover:underline">
                  Terms &amp; Conditions
                </Link>{' '}
                and{' '}
                <Link to="/about#privacy-policy" className="text-secondary hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
