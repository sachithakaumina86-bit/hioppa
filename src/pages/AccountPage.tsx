import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ProductImage } from '../components/ProductImage';
import { useStore } from '../context/StoreContext';
import { authService } from '../services/authService';
import { orderService } from '../services/orderService';
import { Order } from '../types/ecommerce';
import { formatLkr } from '../utils/formatters';

type AuthMode = 'signin' | 'register' | 'forgot';
type AccountTab = 'profile' | 'orders' | 'addresses';

export function AccountPage() {
  const location = useLocation();
  const { customer, setCustomer, signOut, wishlistIds, cartSummary, showToast } = useStore();

  const [authMode, setAuthMode] = useState<AuthMode>('signin');
  const [activeTab, setActiveTab] = useState<AccountTab>(
    location.pathname.includes('/orders') ? 'orders' : 'profile',
  );

  useEffect(() => {
    if (location.pathname.includes('/orders')) {
      setActiveTab('orders');
    }
  }, [location.pathname]);

  // Auth states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [authFeedback, setAuthFeedback] = useState<{ tone: 'error' | 'info'; message: string } | null>(
    null,
  );

  // Order tracking & history
  const [orders] = useState<Order[]>(() => orderService.getOrders());
  const [lookupCode, setLookupCode] = useState('');
  const [lookupResult, setLookupResult] = useState<Order | null | 'not-found'>(null);
  const [expandedOrderNumber, setExpandedOrderNumber] = useState<string | null>(
    orders[0]?.orderNumber || null,
  );

  // Profile edit
  const [editName, setEditName] = useState(customer?.fullName || '');
  const [editMobile, setEditMobile] = useState(customer?.mobile || '');

  // New Address
  const [addrLabel, setAddrLabel] = useState('Home');
  const [addrStreet, setAddrStreet] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrDistrict, setAddrDistrict] = useState('Colombo');
  const [addrProvince, setAddrProvince] = useState('Western Province');
  const [addrPostal, setAddrPostal] = useState('');

  useEffect(() => {
    if (customer) {
      setEditName(customer.fullName);
      setEditMobile(customer.mobile);
    }
  }, [customer]);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const res = authService.signIn(email, password);
    if (!res.ok || !res.customer) {
      setAuthFeedback({ tone: 'error', message: res.error || 'Unable to sign in.' });
      return;
    }
    setCustomer(res.customer);
    setAuthFeedback(null);
    showToast('Welcome Back', `Signed in as ${res.customer.fullName}`);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const res = authService.register({ fullName, email, mobile, password });
    if (!res.ok || !res.customer) {
      setAuthFeedback({ tone: 'error', message: res.error || 'Unable to register.' });
      return;
    }
    setCustomer(res.customer);
    setAuthFeedback(null);
    showToast('Account Created', `Welcome to HI OPPA, ${res.customer.fullName}!`);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    const res = authService.requestPasswordReset(email);
    setAuthFeedback({ tone: res.ok ? 'info' : 'error', message: res.message });
  };

  const handleOrderLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupCode.trim()) return;
    const found = orderService.getOrderByNumber(lookupCode);
    setLookupResult(found || 'not-found');
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer) return;
    const updated = authService.updateProfile({
      ...customer,
      fullName: editName.trim() || customer.fullName,
      mobile: editMobile.trim() || customer.mobile,
    });
    setCustomer(updated);
    showToast('Profile Updated', 'Your customer details have been saved locally.');
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer || !addrStreet.trim() || !addrCity.trim() || !addrPostal.trim()) {
      showToast('Incomplete Address', 'Please enter street, city, and postal code.', 'error');
      return;
    }
    const updated = authService.addAddress(customer, {
      label: addrLabel.trim() || 'Home',
      fullName: customer.fullName,
      phone: customer.mobile,
      streetAddress: addrStreet.trim(),
      city: addrCity.trim(),
      district: addrDistrict,
      province: addrProvince,
      postalCode: addrPostal.trim(),
      isDefault: customer.addresses.length === 0,
    });
    setCustomer(updated);
    setAddrStreet('');
    setAddrCity('');
    setAddrPostal('');
    showToast('Address Saved', 'Your delivery address has been added.');
  };

  return (
    <div className="bg-surface min-h-[75vh] py-10">
      <div className="max-w-7xl mx-auto px-gutter space-y-8">
        <nav className="flex items-center gap-2 font-body-sm text-on-surface-variant" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-secondary transition-colors">
            Home
          </Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-on-surface font-semibold">
            {activeTab === 'orders' ? 'Order Tracking & History' : 'My Account'}
          </span>
        </nav>

        {/* Order Tracking Lookup Strip (Always available even if signed out) */}
        <section className="bg-primary-container text-on-primary rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <span className="font-label-sm uppercase tracking-widest text-secondary-fixed font-bold">
              TRACK YOUR SHIPMENT
            </span>
            <h1 className="font-headline-md font-extrabold">
              {customer ? `Welcome back, ${customer.fullName}` : 'HI OPPA Customer Portal & Order Tracker'}
            </h1>
            <p className="font-body-sm text-slate-300">
              Look up any demo order reference (e.g., HO-123456) or manage your saved Sri Lanka
              delivery addresses and wishlist.
            </p>
          </div>

          <form onSubmit={handleOrderLookup} className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto">
            <input
              type="text"
              value={lookupCode}
              onChange={(e) => setLookupCode(e.target.value)}
              placeholder="Enter Order Ref (HO-XXXXXX)"
              className="px-4 py-3 rounded-full bg-white text-primary-container font-body-sm placeholder:text-slate-400 focus:outline-none min-w-[230px]"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-secondary text-on-secondary font-label-md font-bold hover:opacity-90 transition-opacity cursor-pointer shrink-0"
            >
              Track Order
            </button>
          </form>
        </section>

        {lookupResult && (
          <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-[0_6px_20px_rgba(7,27,56,0.06)]">
            {lookupResult === 'not-found' ? (
              <div className="flex items-center justify-between gap-4">
                <p className="font-body-md text-on-surface-variant">
                  No local demo order found matching <strong>{lookupCode}</strong>. Orders placed in
                  this browser appear below automatically.
                </p>
                <button
                  type="button"
                  onClick={() => setLookupResult(null)}
                  className="text-secondary font-label-md font-bold cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-label-sm uppercase text-secondary font-bold">
                      Tracked Order Found
                    </span>
                    <h3 className="font-headline-sm text-primary-container font-extrabold">
                      {lookupResult.orderNumber} — {lookupResult.status}
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm font-bold">
                    {lookupResult.paymentStatus}
                  </span>
                </div>
                <p className="font-body-sm text-on-surface-variant">
                  Destination: {lookupResult.delivery.streetAddress}, {lookupResult.delivery.city} •
                  Total:{' '}
                  <strong className="text-primary-container tabular-nums">
                    {formatLkr(lookupResult.totalLkr)}
                  </strong>
                </p>
              </div>
            )}
          </div>
        )}

        {!customer ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Auth Card */}
            <div className="lg:col-span-6 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-[0_8px_28px_rgba(7,27,56,0.06)] space-y-6">
              <div className="flex gap-2 p-1 rounded-full bg-surface-container-low">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signin');
                    setAuthFeedback(null);
                  }}
                  className={`flex-1 py-2.5 rounded-full font-label-md font-bold transition-colors cursor-pointer ${
                    authMode === 'signin'
                      ? 'bg-primary-container text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('register');
                    setAuthFeedback(null);
                  }}
                  className={`flex-1 py-2.5 rounded-full font-label-md font-bold transition-colors cursor-pointer ${
                    authMode === 'register'
                      ? 'bg-primary-container text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Create Account
                </button>
              </div>

              <div className="rounded-2xl bg-surface-container-low px-4 py-3 font-body-sm text-on-surface-variant">
                Account sessions are currently stored locally in your browser for demo preview until
                backend authentication credentials are connected.
              </div>

              {authFeedback && (
                <div
                  className={`rounded-2xl px-4 py-3 font-body-sm ${
                    authFeedback.tone === 'error'
                      ? 'bg-error-container text-on-error-container'
                      : 'bg-secondary-fixed/50 text-on-secondary-fixed'
                  }`}
                >
                  {authFeedback.message}
                </div>
              )}

              {authMode === 'signin' && (
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div>
                    <label className="block font-label-md font-semibold mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                  <div>
                    <label className="block font-label-md font-semibold mb-1.5">Password</label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('forgot');
                        setAuthFeedback(null);
                      }}
                      className="font-label-md text-secondary font-semibold hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-primary-container text-on-primary font-label-lg font-bold hover:bg-secondary transition-colors cursor-pointer"
                  >
                    Sign In to HI OPPA
                  </button>
                </form>
              )}

              {authMode === 'register' && (
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="block font-label-md font-semibold mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                  <div>
                    <label className="block font-label-md font-semibold mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                  <div>
                    <label className="block font-label-md font-semibold mb-1.5">
                      Mobile / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="+94 77 123 4567"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                  <div>
                    <label className="block font-label-md font-semibold mb-1.5">
                      Password (min. 6 characters)
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a password"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-primary-container text-on-primary font-label-lg font-bold hover:bg-secondary transition-colors cursor-pointer"
                  >
                    Create Customer Account
                  </button>
                </form>
              )}

              {authMode === 'forgot' && (
                <form onSubmit={handleForgotPassword} className="space-y-4">
                  <p className="font-body-md text-on-surface-variant">
                    Enter your registered email address to receive password reset guidance.
                  </p>
                  <div>
                    <label className="block font-label-md font-semibold mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="flex-1 py-3.5 rounded-full bg-primary-container text-on-primary font-label-lg font-bold hover:bg-secondary transition-colors cursor-pointer"
                    >
                      Request Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthMode('signin')}
                      className="px-5 py-3.5 rounded-full bg-surface-container-low font-label-lg font-semibold cursor-pointer"
                    >
                      Back
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Guest Orders & Quick Links */}
            <div className="lg:col-span-6 space-y-5">
              <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-[0_8px_28px_rgba(7,27,56,0.06)] space-y-4">
                <h2 className="font-headline-sm text-primary-container font-bold">
                  Recent Browser Orders ({orders.length})
                </h2>
                {orders.length === 0 ? (
                  <p className="font-body-md text-on-surface-variant">
                    You have not placed any orders in this browser session yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {orders.slice(0, 4).map((ord) => (
                      <div
                        key={ord.orderNumber}
                        className="rounded-2xl bg-surface-container-low p-4 flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-label-lg font-bold text-primary-container">
                            {ord.orderNumber}
                          </div>
                          <div className="font-body-sm text-on-surface-variant">
                            {new Date(ord.createdAt).toLocaleDateString()} • {ord.items.length} items
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-label-lg font-extrabold text-primary-container tabular-nums">
                            {formatLkr(ord.totalLkr)}
                          </div>
                          <span className="font-label-sm text-secondary font-bold">
                            {ord.paymentStatus}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Link
                  to="/wishlist"
                  className="bg-surface-container-lowest rounded-2xl p-5 shadow-[0_4px_16px_rgba(7,27,56,0.04)] hover:shadow-md transition-shadow"
                >
                  <span className="material-symbols-outlined text-[24px] text-secondary">
                    favorite
                  </span>
                  <div className="font-headline-sm font-bold text-primary-container mt-2 tabular-nums">
                    {wishlistIds.length} Saved
                  </div>
                  <div className="font-body-sm text-on-surface-variant">View Wishlist</div>
                </Link>
                <Link
                  to="/cart"
                  className="bg-surface-container-lowest rounded-2xl p-5 shadow-[0_4px_16px_rgba(7,27,56,0.04)] hover:shadow-md transition-shadow"
                >
                  <span className="material-symbols-outlined text-[24px] text-primary-container">
                    shopping_bag
                  </span>
                  <div className="font-headline-sm font-bold text-primary-container mt-2 tabular-nums">
                    {cartSummary.totalQuantity} In Bag
                  </div>
                  <div className="font-body-sm text-on-surface-variant">View Cart</div>
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sidebar Navigation */}
            <aside className="lg:col-span-3 bg-surface-container-lowest rounded-3xl p-4 shadow-[0_6px_20px_rgba(7,27,56,0.05)] space-y-2">
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-label-lg font-bold transition-colors cursor-pointer ${
                  activeTab === 'profile'
                    ? 'bg-primary-container text-on-primary'
                    : 'text-on-surface hover:bg-surface-container-low'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">person</span>
                <span>Profile Details</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl font-label-lg font-bold transition-colors cursor-pointer ${
                  activeTab === 'orders'
                    ? 'bg-primary-container text-on-primary'
                    : 'text-on-surface hover:bg-surface-container-low'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[20px]">package_2</span>
                  <span>My Orders</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-secondary text-on-secondary font-label-sm tabular-nums">
                  {orders.length}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('addresses')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-label-lg font-bold transition-colors cursor-pointer ${
                  activeTab === 'addresses'
                    ? 'bg-primary-container text-on-primary'
                    : 'text-on-surface hover:bg-surface-container-low'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">location_on</span>
                <span>Saved Addresses</span>
              </button>
              <Link
                to="/wishlist"
                className="w-full flex items-center justify-between px-4 py-3 rounded-2xl font-label-lg font-bold text-on-surface hover:bg-surface-container-low transition-colors"
              >
                <span className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[20px]">favorite</span>
                  <span>Wishlist</span>
                </span>
                <span className="font-label-sm text-secondary tabular-nums">
                  {wishlistIds.length}
                </span>
              </Link>
              <button
                type="button"
                onClick={signOut}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-label-lg font-bold text-error hover:bg-error-container/40 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">logout</span>
                <span>Sign Out</span>
              </button>
            </aside>

            {/* Main Panel */}
            <div className="lg:col-span-9">
              {activeTab === 'profile' && (
                <form
                  onSubmit={handleProfileSave}
                  className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-[0_6px_20px_rgba(7,27,56,0.05)] space-y-5"
                >
                  <h2 className="font-headline-md text-primary-container font-bold">
                    Personal Profile
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-label-md font-semibold mb-1.5">Full Name</label>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-label-md font-semibold mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={customer.email}
                        disabled
                        className="w-full px-4 py-3 rounded-xl bg-surface-container text-on-surface-variant font-body-md cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <label className="block font-label-md font-semibold mb-1.5">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        value={editMobile}
                        onChange={(e) => setEditMobile(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-surface-container-low text-on-surface font-body-md focus:outline-none"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="px-7 py-3 rounded-full bg-primary-container text-on-primary font-label-lg font-bold hover:bg-secondary transition-colors cursor-pointer"
                  >
                    Save Profile Changes
                  </button>
                </form>
              )}

              {activeTab === 'orders' && (
                <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-[0_6px_20px_rgba(7,27,56,0.05)] space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-headline-md text-primary-container font-bold">
                      My Orders ({orders.length})
                    </h2>
                    <Link
                      to="/shop"
                      className="font-label-md text-secondary font-bold hover:underline"
                    >
                      + New Order
                    </Link>
                  </div>

                  {orders.length === 0 ? (
                    <div className="py-10 text-center space-y-3">
                      <p className="font-body-md text-on-surface-variant">
                        No orders recorded in this session yet.
                      </p>
                      <Link
                        to="/shop"
                        className="inline-block px-6 py-2.5 rounded-full bg-primary-container text-on-primary font-label-md font-bold"
                      >
                        Start Shopping
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((ord) => {
                        const isOpen = expandedOrderNumber === ord.orderNumber;
                        return (
                          <div
                            key={ord.orderNumber}
                            className="rounded-2xl border border-outline-variant/25 overflow-hidden"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedOrderNumber(isOpen ? null : ord.orderNumber)
                              }
                              className="w-full p-4 bg-surface-container-low/60 flex flex-wrap items-center justify-between gap-4 text-left cursor-pointer"
                            >
                              <div>
                                <div className="font-headline-sm text-primary-container font-extrabold">
                                  {ord.orderNumber}
                                </div>
                                <div className="font-body-sm text-on-surface-variant">
                                  {new Date(ord.createdAt).toLocaleString()} • {ord.status}
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm font-bold">
                                  {ord.paymentStatus}
                                </span>
                                <span className="font-headline-sm text-primary-container font-extrabold tabular-nums">
                                  {formatLkr(ord.totalLkr)}
                                </span>
                                <span className="material-symbols-outlined text-[20px]">
                                  {isOpen ? 'expand_less' : 'expand_more'}
                                </span>
                              </div>
                            </button>

                            {isOpen && (
                              <div className="p-4 space-y-4 bg-surface-container-lowest">
                                <div className="space-y-2">
                                  {ord.items.map((it) => (
                                    <div
                                      key={`${ord.orderNumber}-${it.productId}-${it.variantLabel || 'd'}`}
                                      className="flex items-center gap-3"
                                    >
                                      <div className="w-12 h-12 rounded-lg bg-surface-container-low p-1 shrink-0 overflow-hidden">
                                        <ProductImage
                                          src={it.image}
                                          alt={it.productName}
                                          brand={it.brand}
                                          className="w-full h-full object-contain"
                                        />
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <p className="font-label-md font-bold text-primary-container truncate">
                                          {it.productName}
                                        </p>
                                        <p className="font-body-sm text-on-surface-variant">
                                          Qty {it.quantity} × {formatLkr(it.unitPriceLkr)}
                                        </p>
                                      </div>
                                      <span className="font-label-md font-bold tabular-nums">
                                        {formatLkr(it.lineTotalLkr)}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                                <div className="pt-3 border-t border-outline-variant/15 font-body-sm text-on-surface-variant">
                                  Delivery to: {ord.delivery.streetAddress}, {ord.delivery.city},{' '}
                                  {ord.delivery.district} ({ord.delivery.province})
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'addresses' && (
                <div className="space-y-6">
                  <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-[0_6px_20px_rgba(7,27,56,0.05)] space-y-4">
                    <h2 className="font-headline-md text-primary-container font-bold">
                      Saved Sri Lanka Addresses ({customer.addresses.length})
                    </h2>
                    {customer.addresses.length === 0 ? (
                      <p className="font-body-md text-on-surface-variant">
                        No addresses saved yet. Add one below for faster checkout.
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {customer.addresses.map((addr) => (
                          <div
                            key={addr.id}
                            className="rounded-2xl bg-surface-container-low p-4 space-y-1 relative"
                          >
                            <div className="flex items-center justify-between">
                              <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary font-label-sm font-bold">
                                {addr.label}
                              </span>
                              <button
                                type="button"
                                onClick={() => setCustomer(authService.removeAddress(customer, addr.id))}
                                className="text-on-surface-variant hover:text-error font-label-sm cursor-pointer"
                              >
                                Remove
                              </button>
                            </div>
                            <p className="font-label-lg font-bold text-primary-container pt-1">
                              {addr.streetAddress}
                            </p>
                            <p className="font-body-sm text-on-surface-variant">
                              {addr.city}, {addr.district}
                            </p>
                            <p className="font-body-sm text-on-surface-variant">
                              {addr.province} {addr.postalCode}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <form
                    onSubmit={handleAddAddress}
                    className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-[0_6px_20px_rgba(7,27,56,0.05)] space-y-4"
                  >
                    <h3 className="font-headline-sm text-primary-container font-bold">
                      Add New Delivery Address
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-label-md font-semibold mb-1">Label</label>
                        <input
                          type="text"
                          value={addrLabel}
                          onChange={(e) => setAddrLabel(e.target.value)}
                          placeholder="Home / Office"
                          className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low font-body-md focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-label-md font-semibold mb-1">Postal Code</label>
                        <input
                          type="text"
                          value={addrPostal}
                          onChange={(e) => setAddrPostal(e.target.value)}
                          placeholder="00500"
                          className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low font-body-md focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block font-label-md font-semibold mb-1">
                          Street Address
                        </label>
                        <input
                          type="text"
                          value={addrStreet}
                          onChange={(e) => setAddrStreet(e.target.value)}
                          placeholder="No. 42, Galle Road"
                          className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low font-body-md focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-label-md font-semibold mb-1">City</label>
                        <input
                          type="text"
                          value={addrCity}
                          onChange={(e) => setAddrCity(e.target.value)}
                          placeholder="Colombo"
                          className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low font-body-md focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-label-md font-semibold mb-1">District</label>
                        <input
                          type="text"
                          value={addrDistrict}
                          onChange={(e) => setAddrDistrict(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low font-body-md focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block font-label-md font-semibold mb-1">Province</label>
                        <input
                          type="text"
                          value={addrProvince}
                          onChange={(e) => setAddrProvince(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low font-body-md focus:outline-none"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-full bg-primary-container text-on-primary font-label-lg font-bold hover:bg-secondary transition-colors cursor-pointer"
                    >
                      Save Address
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
