import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '../constants/company';

export function Footer() {
  return (
    <footer className="w-full bg-surface-container-low text-on-surface-variant pt-16 pb-12 shadow-[0_-1px_12px_rgba(7,27,56,0.03)]">
      <div className="max-w-7xl mx-auto px-gutter">
        {/* 4 Trust Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pb-12">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-surface-container-lowest">
            <span className="material-symbols-outlined text-[28px] text-secondary">
              verified_user
            </span>
            <div>
              <h4 className="font-label-lg text-on-surface font-bold">100% Genuine Guaranteed</h4>
              <p className="font-body-sm text-on-surface-variant mt-0.5">
                Direct import from authorized distributors in Korea &amp; globally.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-surface-container-lowest">
            <span className="material-symbols-outlined text-[28px] text-primary-container">
              local_shipping
            </span>
            <div>
              <h4 className="font-label-lg text-on-surface font-bold">
                Islandwide Secure Delivery
              </h4>
              <p className="font-body-sm text-on-surface-variant mt-0.5">
                Rapid, insured door-to-door delivery across Sri Lanka.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-surface-container-lowest">
            <span className="material-symbols-outlined text-[28px] text-secondary">
              support_agent
            </span>
            <div>
              <h4 className="font-label-lg text-on-surface font-bold">Dedicated Global Care</h4>
              <p className="font-body-sm text-on-surface-variant mt-0.5">
                Hotline support available in Sri Lanka and Korea.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-surface-container-lowest">
            <span className="material-symbols-outlined text-[28px] text-tertiary-container">
              health_and_safety
            </span>
            <div>
              <h4 className="font-label-lg text-on-surface font-bold">Authentic Sourcing</h4>
              <p className="font-body-sm text-on-surface-variant mt-0.5">
                Officially managed by registered import corporation.
              </p>
            </div>
          </div>
        </div>

        {/* 5-Column Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-10">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={COMPANY_INFO.logos.hiOppa}
                alt="HI OPPA Official Brand Logo"
                className="h-10 w-auto object-contain"
              />
              <span className="font-headline-sm text-primary font-bold">HI OPPA</span>
            </div>

            <p className="font-headline-sm text-secondary italic font-semibold">
              &ldquo;{COMPANY_INFO.mainTagline}&rdquo;
            </p>

            <p className="font-body-md text-on-surface-variant max-w-sm">
              HI OPPA is the premier customer-facing shopping brand operated by{' '}
              <strong className="text-on-surface font-semibold">
                {COMPANY_INFO.legalCompanyName}
              </strong>
              , curating authentic Korean beauty, culinary delights, and world-class trendwear.
            </p>

            <div className="pt-2">
              <span className="font-label-sm text-on-surface-variant uppercase tracking-wider block mb-2">
                Social Channels
              </span>
              <div className="flex flex-wrap items-center gap-2 font-label-md text-on-surface">
                <a
                  href={COMPANY_INFO.socials[0].url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-medium hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-colors"
                >
                  Facebook: HI OPPA
                </a>
                <a
                  href={COMPANY_INFO.socials[1].url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-medium hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-colors"
                >
                  Instagram: @hioppa
                </a>
                <a
                  href={COMPANY_INFO.socials[2].url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-medium hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-colors"
                >
                  TikTok: @hioppa.lk
                </a>
                <a
                  href={COMPANY_INFO.socials[3].url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-medium hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-colors"
                >
                  YouTube: HI OPPA
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-label-lg text-on-surface uppercase tracking-wider mb-4 font-bold">
              Quick Links
            </h3>
            <ul className="space-y-2.5 font-body-sm">
              <li>
                <Link to="/shop" className="hover:text-secondary transition-colors">
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/category/cosmetics-skincare"
                  className="hover:text-secondary transition-colors"
                >
                  Cosmetics &amp; Skincare
                </Link>
              </li>
              <li>
                <Link
                  to="/category/food-beverages"
                  className="hover:text-secondary transition-colors"
                >
                  Food &amp; Beverages
                </Link>
              </li>
              <li>
                <Link
                  to="/category/korean-products"
                  className="hover:text-secondary transition-colors"
                >
                  Korean Authentic Hub
                </Link>
              </li>
              <li>
                <Link to="/brands" className="hover:text-secondary transition-colors">
                  Brand Curations
                </Link>
              </li>
              <li>
                <Link to="/special-offers" className="hover:text-secondary transition-colors">
                  Special Offers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-label-lg text-on-surface uppercase tracking-wider mb-4 font-bold">
              Customer Care
            </h3>
            <ul className="space-y-2.5 font-body-sm">
              <li>
                <Link to="/account/orders" className="hover:text-secondary transition-colors">
                  Track My Order
                </Link>
              </li>
              <li>
                <Link to="/about#shipping-policy" className="hover:text-secondary transition-colors">
                  Islandwide Shipping
                </Link>
              </li>
              <li>
                <Link to="/about#return-policy" className="hover:text-secondary transition-colors">
                  Returns &amp; Refunds
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-secondary transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-secondary transition-colors">
                  Account Portal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-label-lg text-on-surface uppercase tracking-wider mb-4 font-bold">
              Direct Support
            </h3>
            <div className="space-y-3 font-body-sm">
              <a
                href={COMPANY_INFO.contacts.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2 hover:text-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-[18px] text-secondary shrink-0">
                  chat
                </span>
                <div>
                  <span className="block font-semibold text-on-surface">WhatsApp Support</span>
                  <span>{COMPANY_INFO.contacts.whatsappDisplay}</span>
                </div>
              </a>

              <a
                href="tel:+94761482232"
                className="flex items-start gap-2 hover:text-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-[18px] text-primary shrink-0">
                  person
                </span>
                <div>
                  <span className="block font-semibold text-on-surface">Sri Lanka Director</span>
                  <span>{COMPANY_INFO.contacts.sriLankaDirector}</span>
                </div>
              </a>

              <a
                href="tel:+821040752996"
                className="flex items-start gap-2 hover:text-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-[18px] text-primary shrink-0">
                  flag
                </span>
                <div>
                  <span className="block font-semibold text-on-surface">Korea Owner</span>
                  <span>{COMPANY_INFO.contacts.koreaOwner}</span>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.contacts.hiOppaEmail}`}
                className="flex items-start gap-2 hover:text-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-[18px] text-secondary shrink-0">
                  mail
                </span>
                <div className="truncate">
                  <span>{COMPANY_INFO.contacts.hiOppaEmail}</span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 pb-4 flex flex-col md:flex-row items-center justify-between gap-4 font-body-sm border-t border-outline-variant/20">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
            <p>© {new Date().getFullYear()} HI OPPA. All rights reserved.</p>
            <span className="hidden sm:inline">•</span>
            <p>
              Operated by{' '}
              <strong className="text-on-surface">{COMPANY_INFO.legalCompanyName}</strong>.
            </p>
          </div>
          <div className="flex items-center gap-4 text-on-surface-variant">
            <Link to="/about#privacy-policy" className="hover:text-on-surface transition-colors">
              Privacy Policy
            </Link>
            <Link to="/about#terms-conditions" className="hover:text-on-surface transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/about" className="hover:text-on-surface transition-colors">
              Authentic Sourcing
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
