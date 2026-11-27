import { useState } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '../constants/company';
import { useStore } from '../context/StoreContext';

export function ContactPage() {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Product Authenticity & Orders');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      showToast('Missing Information', 'Please enter your name, email, and message.', 'error');
      return;
    }
    setSubmitted(true);
    showToast('Inquiry Recorded', 'You can also reach us immediately on WhatsApp for fast reply.');
  };

  return (
    <div className="bg-surface min-h-[75vh] py-12">
      <div className="max-w-7xl mx-auto px-gutter space-y-10">
        <nav className="flex items-center gap-2 font-body-sm text-on-surface-variant" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-secondary transition-colors">
            Home
          </Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-on-surface font-semibold">Contact Us</span>
        </nav>

        <div className="max-w-3xl space-y-3">
          <span className="inline-block px-3.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm font-bold uppercase tracking-widest">
            SRI LANKA &amp; SOUTH KOREA DIRECT DESK
          </span>
          <h1 className="font-display-md text-primary-container font-extrabold">
            Connect With HI OPPA
          </h1>
          <p className="font-body-lg text-on-surface-variant">
            Reach our customer support, Sri Lanka management, or South Korea sourcing leadership
            directly via WhatsApp, phone, or email. Operated by{' '}
            <strong className="text-primary-container">{COMPANY_INFO.legalCompanyName}</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Official Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href={COMPANY_INFO.contacts.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="block rounded-3xl bg-primary-container text-on-primary p-6 shadow-lg hover:bg-secondary transition-colors group"
            >
              <div className="flex items-center justify-between">
                <span className="font-label-sm uppercase tracking-wider text-secondary-fixed font-bold">
                  Fastest Customer Response
                </span>
                <span className="material-symbols-outlined">arrow_outward</span>
              </div>
              <h2 className="font-headline-md font-extrabold mt-2">
                WhatsApp: {COMPANY_INFO.contacts.whatsappDisplay}
              </h2>
              <p className="font-body-sm text-slate-200 mt-1">
                Order updates, ramyun bulk packs, skincare routine guidance, and delivery queries.
              </p>
            </a>

            <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-[0_6px_20px_rgba(7,27,56,0.05)] space-y-4">
              <h3 className="font-headline-sm text-primary-container font-bold">
                Leadership &amp; Corporate Emails
              </h3>

              <div className="space-y-3 font-body-md">
                <a
                  href="tel:+94761482232"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low hover:bg-secondary-fixed/40 transition-colors"
                >
                  <div>
                    <span className="font-label-sm uppercase text-secondary font-bold block">
                      Sri Lanka Director
                    </span>
                    <span className="font-bold text-primary-container">
                      {COMPANY_INFO.contacts.sriLankaDirector}
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-primary-container">call</span>
                </a>

                <a
                  href="tel:+821040752996"
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low hover:bg-secondary-fixed/40 transition-colors"
                >
                  <div>
                    <span className="font-label-sm uppercase text-secondary font-bold block">
                      Korea Owner
                    </span>
                    <span className="font-bold text-primary-container">
                      {COMPANY_INFO.contacts.koreaOwner}
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-primary-container">call</span>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.contacts.hiOppaEmail}`}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low hover:bg-secondary-fixed/40 transition-colors"
                >
                  <div className="min-w-0">
                    <span className="font-label-sm uppercase text-secondary font-bold block">
                      HI OPPA Customer Email
                    </span>
                    <span className="font-bold text-primary-container break-all">
                      {COMPANY_INFO.contacts.hiOppaEmail}
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-primary-container shrink-0">
                    mail
                  </span>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.contacts.companyEmail}`}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low hover:bg-secondary-fixed/40 transition-colors"
                >
                  <div className="min-w-0">
                    <span className="font-label-sm uppercase text-secondary font-bold block">
                      Corporate Email ({COMPANY_INFO.legalCompanyName})
                    </span>
                    <span className="font-bold text-primary-container break-all">
                      {COMPANY_INFO.contacts.companyEmail}
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-primary-container shrink-0">
                    business
                  </span>
                </a>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-[0_6px_20px_rgba(7,27,56,0.05)] space-y-3">
              <h3 className="font-headline-sm text-primary-container font-bold">
                Official Social Channels
              </h3>
              <div className="grid grid-cols-2 gap-2.5">
                {COMPANY_INFO.socials.map((soc) => (
                  <a
                    key={soc.platform}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-2xl bg-surface-container-low hover:bg-secondary-fixed text-on-surface transition-colors"
                  >
                    <span className="font-label-sm text-secondary font-bold block">
                      {soc.platform}
                    </span>
                    <span className="font-label-md font-bold text-primary-container">
                      {soc.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Inquiry Form */}
          <div className="lg:col-span-7 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-[0_8px_28px_rgba(7,27,56,0.06)]">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-secondary-fixed text-on-secondary-fixed mx-auto flex items-center justify-center">
                  <span className="material-symbols-outlined text-[32px]">mark_email_read</span>
                </div>
                <h2 className="font-headline-md text-primary-container font-bold">
                  Message Prepared for HI OPPA Support
                </h2>
                <p className="font-body-md text-on-surface-variant max-w-md mx-auto">
                  Thank you, {name}. In this storefront preview, we recommend forwarding urgent
                  queries directly via WhatsApp or email for an immediate response.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={`${COMPANY_INFO.contacts.whatsappLink}?text=${encodeURIComponent(
                      `Hi HI OPPA (${topic}): ${message} — From ${name} (${email})`,
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 rounded-full bg-primary-container text-on-primary font-label-lg font-bold hover:bg-secondary transition-colors"
                  >
                    Send Directly via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="px-6 py-3 rounded-full bg-surface-container-low font-label-lg font-semibold cursor-pointer"
                  >
                    New Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-headline-md text-primary-container font-bold">
                    Send Us a Message
                  </h2>
                  <p className="font-body-sm text-on-surface-variant mt-1">
                    Ask about upcoming Korean arrivals, custom product sourcing, or wholesale
                    inquiries.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-label-md font-semibold mb-1.5">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                  <div>
                    <label className="block font-label-md font-semibold mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                  <div>
                    <label className="block font-label-md font-semibold mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+94 77 ..."
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                  <div>
                    <label className="block font-label-md font-semibold mb-1.5">Topic</label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    >
                      <option>Product Authenticity &amp; Orders</option>
                      <option>Custom Korea Product Request</option>
                      <option>Skincare Consultation</option>
                      <option>Bulk Ramyun &amp; Cafe Supply</option>
                      <option>Corporate / Trade Inquiry</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block font-label-md font-semibold mb-1.5">Message *</label>
                    <textarea
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us how our Sri Lanka or Seoul team can help..."
                      className="w-full px-4 py-3 rounded-xl bg-surface-container-low font-body-md focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-8 py-3.5 rounded-full bg-primary-container text-on-primary font-label-lg font-bold hover:bg-secondary transition-colors cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
