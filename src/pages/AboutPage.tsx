import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { COMPANY_INFO } from '../constants/company';
import { formatLkr } from '../utils/formatters';

interface PolicyItem {
  id: string;
  title: string;
  summary: string;
  details: string[];
}

const POLICIES: PolicyItem[] = [
  {
    id: 'privacy-policy',
    title: 'Privacy Policy',
    summary:
      'How HI OPPA and HANGUK ECO TRADE LANKA (PVT) LIMITED collect, protect, and use customer delivery and contact information.',
    details: [
      'Customer contact information (name, email, Sri Lankan delivery address, and phone/WhatsApp number) is used exclusively to fulfill orders, coordinate islandwide courier dispatch, and respond to support inquiries.',
      'In this storefront preview environment, cart items, wishlists, demo account profiles, and demo orders are saved locally in your browser storage.',
      'We never sell or rent customer contact details to third parties. For privacy requests, contact hioppa.lk@gmail.com or hanguk.ecotrade@gmail.com.',
    ],
  },
  {
    id: 'terms-conditions',
    title: 'Terms & Conditions',
    summary:
      'Terms governing product authenticity, LKR pricing, international sourcing, and customer orders with HI OPPA.',
    details: [
      'HI OPPA is operated by HANGUK ECO TRADE LANKA (PVT) LIMITED. All brand names, product labels, and authentic imported goods remain the property of their respective manufacturers.',
      'Placeholder retail figures shown in the demo storefront are subject to official confirmation prior to dispatch when real-time inventory sync is active.',
      'Orders placed via Cash on Delivery or Direct Bank Transfer are confirmed after verification through official HI OPPA channels (+94 77 084 7071).',
    ],
  },
  {
    id: 'shipping-policy',
    title: 'Shipping & Delivery Policy',
    summary:
      'Islandwide Sri Lanka courier delivery timelines, packaging standards, and free shipping threshold.',
    details: [
      `Standard islandwide delivery across Sri Lanka is ${formatLkr(COMPANY_INFO.standardDeliveryChargeLkr)}, and orders above ${formatLkr(COMPANY_INFO.freeShippingThresholdLkr)} qualify for complimentary islandwide shipping.`,
      'Colombo & suburbs typically deliver within 24–48 hours; outer-district islandwide deliveries arrive within 2–4 working days.',
      'Fragile skincare serums, glass droppers, and ramyun packs are cushioned in protective export-grade packaging before handover.',
    ],
  },
  {
    id: 'return-policy',
    title: 'Return & Refund Policy',
    summary:
      'Quality assurance and return eligibility for damaged, incorrect, or defective items upon delivery.',
    details: [
      'If an item arrives damaged, sealed-broken, or incorrect, notify HI OPPA within 48 hours of delivery via WhatsApp (+94 77 084 7071) with clear unboxing photos.',
      'Due to hygiene and food safety standards, opened cosmetics, skincare, or food & beverage packs cannot be returned unless verified defective.',
      'Approved replacements or refunds are coordinated directly by our Sri Lanka operations team.',
    ],
  },
];

export function AboutPage() {
  const location = useLocation();
  const [openPolicyId, setOpenPolicyId] = useState<string>('privacy-policy');

  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash && POLICIES.some((p) => p.id === hash)) {
      setOpenPolicyId(hash);
      const target = document.getElementById(hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }
  }, [location.hash]);

  return (
    <div className="bg-surface">
      {/* Brand + Company Dual-Identity Hero */}
      <section className="py-12 sm:py-16 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-gutter grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm font-bold uppercase tracking-widest">
              OUR BRAND &amp; CORPORATE IDENTITY
            </span>
            <h1 className="font-display-md sm:font-display-lg text-primary-container font-extrabold leading-tight">
              {COMPANY_INFO.mainTagline}
            </h1>
            <p className="font-headline-sm text-secondary font-semibold italic">
              {COMPANY_INFO.alternativeTagline}
            </p>
            <p className="font-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
              <strong className="text-primary-container">HI OPPA</strong> is a Sri Lankan
              international shopping brand operated by{' '}
              <strong className="text-primary-container">{COMPANY_INFO.legalCompanyName}</strong>,
              connecting shoppers across Sri Lanka with genuine Korean cosmetics, viral ramyun &amp;
              beverages, Chinese lifestyle innovations, and trusted global essentials.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/shop"
                className="px-7 py-3.5 rounded-full bg-primary-container text-on-primary font-label-lg font-bold hover:bg-secondary transition-colors"
              >
                Explore All Products
              </Link>
              <Link
                to="/contact"
                className="px-7 py-3.5 rounded-full bg-surface-container-low text-on-surface font-label-lg font-bold hover:bg-surface-container transition-colors"
              >
                Direct Support Channels
              </Link>
            </div>
          </div>

          {/* Dual Official Logos Card (Logo A + Logo B preserved strictly in their distinct roles) */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-5">
            <div className="rounded-3xl bg-surface-container-low p-6 flex items-center gap-5 shadow-[0_8px_24px_rgba(7,27,56,0.05)]">
              <div className="w-28 h-20 rounded-2xl bg-white p-2.5 flex items-center justify-center shrink-0">
                <img
                  src={COMPANY_INFO.logos.hiOppa}
                  alt="HI OPPA Primary Shopping Brand Logo"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div>
                <span className="font-label-sm uppercase tracking-wider text-secondary font-bold block">
                  Consumer Shopping Brand
                </span>
                <h2 className="font-headline-sm text-primary-container font-extrabold">HI OPPA</h2>
                <p className="font-body-sm text-on-surface-variant mt-0.5">
                  Customer-facing e-commerce retail brand in Sri Lanka.
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-surface-container-low p-6 flex items-center gap-5 shadow-[0_8px_24px_rgba(7,27,56,0.05)]">
              <div className="w-28 h-20 rounded-2xl bg-white p-3 flex items-center justify-center shrink-0">
                <img
                  src={COMPANY_INFO.logos.hetl}
                  alt="HANGUK ECO TRADE LANKA (PVT) LIMITED Corporate Logo"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div>
                <span className="font-label-sm uppercase tracking-wider text-primary-container font-bold block">
                  Registered Parent Corporation
                </span>
                <h2 className="font-label-lg text-primary-container font-extrabold leading-snug">
                  {COMPANY_INFO.legalCompanyName}
                </h2>
                <p className="font-body-sm text-on-surface-variant mt-0.5">
                  International procurement, batch verification &amp; import governance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Sourcing Hubs */}
      <section className="py-14 max-w-7xl mx-auto px-gutter space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="font-label-sm uppercase tracking-widest text-secondary font-bold">
            INTERNATIONAL TRADE NETWORK
          </span>
          <h2 className="font-headline-lg text-primary-container font-extrabold">
            Direct Sourcing Across Global Hubs
          </h2>
          <p className="font-body-md text-on-surface-variant">
            Every shipment is coordinated between our leadership in South Korea and Sri Lanka to
            ensure authentic batch integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: 'flag',
              title: 'South Korea',
              subtitle: 'Flagship Beauty & Gourmet',
              body: 'Direct sourcing from Olive Young trends, Medicube, Anua, COSRX, Nongshim, and Migawon.',
              tag: 'Seoul Procurement',
            },
            {
              icon: 'public',
              title: 'China & East Asia',
              subtitle: 'Smart Lifestyle & Tech',
              body: 'Trendwear, minimalist desk lamps, organizers, and portable electronics curated for daily life.',
              tag: 'East Asia Hub',
            },
            {
              icon: 'local_shipping',
              title: 'Sri Lanka',
              subtitle: 'Islandwide Dispatch',
              body: 'Local quality checks, protective repacking, and rapid door-to-door courier delivery.',
              tag: 'Islandwide Coverage',
            },
            {
              icon: 'language',
              title: 'Global Selection',
              subtitle: 'International Favorites',
              body: 'Limited-edition wellness supplements, matcha, accessories, and seasonal gift boxes.',
              tag: 'Verified Batches',
            },
          ].map((hub) => (
            <div
              key={hub.title}
              className="bg-surface-container-lowest rounded-3xl p-6 shadow-[0_6px_20px_rgba(7,27,56,0.04)] flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center">
                  <span className="material-symbols-outlined text-[22px]">{hub.icon}</span>
                </div>
                <div>
                  <span className="font-label-sm uppercase tracking-wider text-secondary font-bold">
                    {hub.subtitle}
                  </span>
                  <h3 className="font-headline-sm text-primary-container font-extrabold">
                    {hub.title}
                  </h3>
                </div>
                <p className="font-body-sm text-on-surface-variant">{hub.body}</p>
              </div>
              <span className="font-label-sm text-primary font-bold">{hub.tag}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Expandable Legal & Customer Policy Accordions (Required at bottom of About Us) */}
      <section className="py-14 bg-surface-container-lowest">
        <div className="max-w-4xl mx-auto px-gutter space-y-6">
          <div className="text-center space-y-2">
            <span className="font-label-sm uppercase tracking-widest text-secondary font-bold">
              CUSTOMER POLICIES &amp; GOVERNANCE
            </span>
            <h2 className="font-headline-lg text-primary-container font-extrabold">
              Store Policies &amp; Legal Information
            </h2>
            <p className="font-body-md text-on-surface-variant">
              Operated by {COMPANY_INFO.legalCompanyName}. Select any policy below to expand full
              details.
            </p>
          </div>

          <div className="space-y-3">
            {POLICIES.map((policy) => {
              const isOpen = openPolicyId === policy.id;
              return (
                <div
                  key={policy.id}
                  id={policy.id}
                  className="scroll-mt-40 rounded-2xl bg-surface-container-low/70 border border-outline-variant/25 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenPolicyId(isOpen ? '' : policy.id)}
                    className="w-full p-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-surface-container-low transition-colors"
                  >
                    <div>
                      <h3 className="font-headline-sm text-primary-container font-bold">
                        {policy.title}
                      </h3>
                      <p className="font-body-sm text-on-surface-variant mt-0.5">
                        {policy.summary}
                      </p>
                    </div>
                    <span className="material-symbols-outlined text-[22px] text-primary-container shrink-0">
                      {isOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 space-y-2.5 border-t border-outline-variant/15 bg-surface-container-lowest">
                      {policy.details.map((line, i) => (
                        <p key={i} className="font-body-md text-on-surface-variant leading-relaxed">
                          • {line}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
