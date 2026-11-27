import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductImage } from '../components/ProductImage';
import { COMPANY_INFO } from '../constants/company';
import { useStore } from '../context/StoreContext';
import { productService } from '../services/productService';
import { BrandSlug } from '../types/ecommerce';
import { formatLkr } from '../utils/formatters';

const K_BEAUTY_TABS: { slug: BrandSlug; label: string }[] = [
  { slug: 'medicube', label: 'Medicube' },
  { slug: 'anua', label: 'Anua' },
  { slug: 'cosrx', label: 'COSRX' },
  { slug: 'beauty-of-joseon', label: 'Beauty of Joseon' },
  { slug: 'skin1004', label: 'SKIN1004' },
  { slug: 'torriden', label: 'Torriden' },
  { slug: 'round-lab', label: 'Round Lab' },
];

export function HomePage() {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView, showToast } = useStore();
  const [activeBeautyBrand, setActiveBeautyBrand] = useState<BrandSlug>('medicube');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(14 * 3600 + 28 * 60 + 9);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;
  const formattedTimer = `${hours}h : ${minutes < 10 ? '0' : ''}${minutes}m : ${
    seconds < 10 ? '0' : ''
  }${seconds}s`;

  const allProducts = productService.getAll();

  const weeklyHotDeals = useMemo(() => {
    const dealIds = [
      'nongshim-ansung',
      'neoguri-seafood',
      'shin-cheese',
      'carbo-hotdak',
      'medicube-zero-pore',
      'original-hotdak',
    ];
    return dealIds
      .map((id) => allProducts.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, [allProducts]);

  const beautyShowcase = useMemo(() => {
    const brandProducts = allProducts.filter(
      (p) => p.categorySlug === 'cosmetics-skincare' && p.brandSlug === activeBeautyBrand,
    );
    if (brandProducts.length >= 6) return brandProducts.slice(0, 6);
    const others = allProducts.filter(
      (p) => p.categorySlug === 'cosmetics-skincare' && p.brandSlug !== activeBeautyBrand,
    );
    return [...brandProducts, ...others].slice(0, 6);
  }, [allProducts, activeBeautyBrand]);

  const noodleShowcase = useMemo(() => {
    const noodleIds = [
      'carbo-hotdak',
      'original-hotdak',
      'shin-cheese',
      'neoguri-seafood',
      'nongshim-ansung',
      'jin-ramen-spicy',
    ];
    const items = noodleIds
      .map((id) => allProducts.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
    if (items.length >= 6) return items.slice(0, 6);
    const moreFood = allProducts.filter(
      (p) => p.categorySlug === 'food-beverages' && !noodleIds.includes(p.id),
    );
    return [...items, ...moreFood].slice(0, 6);
  }, [allProducts]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    showToast('Subscribed!', 'Welcome to HI OPPA VIP Club.');
    setNewsletterEmail('');
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. MAGAZINE HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-surface-container-low via-surface to-surface-container-lowest pt-3 pb-8 md:pt-5 md:pb-12">
        <div className="absolute -top-24 -left-20 w-96 h-96 rounded-full bg-secondary-fixed/30 blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-primary-fixed/25 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-gutter relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Copy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-7 space-y-5"
            >
              {/* Trust Top Pill */}
              <div className="inline-flex items-center gap-2 bg-surface-container-lowest px-4 py-1.5 rounded-full shadow-sm">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                <span className="font-label-sm uppercase tracking-wider text-secondary">
                  DIRECT KOREA &amp; GLOBAL IMPORTS
                </span>
                <span className="text-outline-variant">•</span>
                <span className="font-body-sm text-on-surface-variant font-medium">
                  Islandwide Courier Across Sri Lanka
                </span>
              </div>

              <div className="space-y-3">
                <span className="font-label-md uppercase tracking-widest text-secondary font-bold block">
                  {COMPANY_INFO.legalCompanyName} PRESENTS
                </span>
                <h1 className="font-display-lg-mobile md:font-display-lg md:text-[56px] md:leading-[64px] text-primary-container tracking-tight">
                  Bringing the World <br />
                  <span className="text-secondary italic">Closer to You.</span>
                </h1>
              </div>

              <p className="font-body-lg text-on-surface-variant max-w-xl leading-relaxed">
                Discover your favourite authentic Korean skincare essentials, viral K-beauty icons,
                gourmet ramyun &amp; spicy noodles, and exciting lifestyle trends from around the
                globe — safely imported and delivered islandwide to your doorstep.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-primary-container text-on-primary font-label-lg shadow-md hover:shadow-xl hover:bg-secondary transition-all duration-300"
                >
                  <span>Explore All Products</span>
                  <span className="material-symbols-outlined text-[18px] text-tertiary-fixed">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  to="/category/cosmetics-skincare"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-surface-container-lowest text-secondary font-label-lg shadow-sm hover:bg-secondary-fixed/50 transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                  <span>Discover Korean Beauty</span>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 max-w-lg">
                <div className="p-3.5 rounded-xl bg-surface-container-lowest/80 backdrop-blur-sm shadow-sm">
                  <div className="font-headline-md text-primary-container font-extrabold">100%</div>
                  <div className="font-body-sm text-on-surface-variant font-medium">
                    Genuine Authenticity
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-surface-container-lowest/80 backdrop-blur-sm shadow-sm">
                  <div className="font-headline-md text-secondary font-extrabold">2,500+</div>
                  <div className="font-body-sm text-on-surface-variant font-medium">
                    Monthly Happy Orders
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-surface-container-lowest/80 backdrop-blur-sm shadow-sm">
                  <div className="font-headline-md text-primary-container font-extrabold">48-72h</div>
                  <div className="font-body-sm text-on-surface-variant font-medium">
                    Sri Lanka Express
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Visual Showcase / Dynamic Product Triad */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative w-full aspect-[4/5] rounded-3xl bg-surface-container p-4 shadow-xl flex flex-col justify-between overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-secondary-fixed/40 via-surface-container-low to-primary-fixed/30 pointer-events-none" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="bg-surface-container-lowest text-primary-container font-label-sm uppercase tracking-wider px-3 py-1 rounded-full shadow-sm font-bold">
                    Seoul Trend Radar
                  </span>
                  <div className="flex items-center gap-1 bg-surface-container-lowest/90 px-2.5 py-1 rounded-full shadow-sm">
                    <span
                      className="material-symbols-outlined text-[15px] text-tertiary-fixed-dim"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <span className="font-label-sm font-bold text-on-surface">4.9 / 5.0</span>
                  </div>
                </div>

                {/* Product Triad */}
                <div className="relative z-10 my-auto py-4 flex items-center justify-center">
                  {/* Left Floating Pill: Carbo Hotdak */}
                  <button
                    type="button"
                    onClick={() => openQuickView('carbo-hotdak')}
                    className="absolute -left-2 sm:-left-3 bottom-6 w-28 sm:w-32 md:w-36 rounded-2xl bg-surface-container-lowest p-2 shadow-lg transform -rotate-6 hover:rotate-0 transition-transform duration-300 z-20 cursor-pointer text-left"
                  >
                    <div className="w-full aspect-square rounded-xl bg-surface-container-low flex items-center justify-center overflow-hidden p-1">
                      <ProductImage
                        src="/assets/aistudio/screen_a377e6b5.png"
                        alt="Migawon Carbo HOTDAK Stir-Fry Ramen 140g"
                        brand="Migawon"
                        className="object-contain w-full h-full"
                        loading="eager"
                      />
                    </div>
                    <div className="mt-2 text-center">
                      <div className="font-label-sm text-[10px] text-secondary font-bold uppercase truncate">
                        Carbo Hotdak
                      </div>
                      <div className="font-label-md text-primary font-extrabold tabular-nums">
                        LKR 990
                      </div>
                    </div>
                  </button>

                  {/* Center Main Focal Item: Medicube Zero Pore */}
                  <button
                    type="button"
                    onClick={() => openQuickView('medicube-zero-pore')}
                    className="relative w-44 sm:w-48 md:w-56 aspect-square rounded-2xl bg-surface-container-lowest p-3 shadow-2xl z-10 transform hover:scale-105 transition-transform duration-300 cursor-pointer"
                  >
                    <div className="absolute -top-3 right-2 bg-secondary text-on-secondary font-label-sm text-[10px] uppercase font-bold px-2 py-0.5 rounded-full shadow">
                      #1 Viral Cream
                    </div>
                    <div className="w-full h-full rounded-xl bg-surface-container-low flex items-center justify-center overflow-hidden">
                      <ProductImage
                        src="/assets/aistudio/screen_a90dcaf7.png"
                        alt="Medicube Zero Pore One Day Cream 50ml"
                        brand="Medicube"
                        className="object-cover w-full h-full"
                        loading="eager"
                      />
                    </div>
                  </button>

                  {/* Right Floating Eye Cream: Medicube PDRN */}
                  <button
                    type="button"
                    onClick={() => openQuickView('medicube-pdrn-eye')}
                    className="absolute -right-2 sm:-right-3 top-8 w-24 sm:w-28 md:w-32 rounded-2xl bg-surface-container-lowest p-2 shadow-lg transform rotate-6 hover:rotate-0 transition-transform duration-300 z-20 cursor-pointer text-left"
                  >
                    <div className="w-full aspect-[3/4] rounded-xl bg-surface-container-low flex items-center justify-center overflow-hidden p-1">
                      <ProductImage
                        src="/assets/aistudio/screen_0936b717.png"
                        alt="Medicube PDRN Pink Peptide Eye Cream 30ml"
                        brand="Medicube"
                        className="object-contain w-full h-full"
                        loading="eager"
                      />
                    </div>
                    <div className="mt-2 text-center">
                      <div className="font-label-sm text-[10px] text-secondary font-bold uppercase truncate">
                        PDRN Peptide
                      </div>
                      <div className="font-label-md text-primary font-extrabold tabular-nums">
                        LKR 7,900
                      </div>
                    </div>
                  </button>
                </div>

                {/* Bottom Floating Trust Pill */}
                <div className="relative z-10 bg-surface-container-lowest/90 backdrop-blur-md p-3 rounded-2xl shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed">
                      <span className="material-symbols-outlined text-[20px]">local_shipping</span>
                    </span>
                    <div>
                      <div className="font-label-md text-on-surface font-bold">
                        Door-To-Door Shipping
                      </div>
                      <div className="font-body-sm text-on-surface-variant">
                        Colombo same day • Islandwide in 48-72h
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openQuickView('medicube-zero-pore')}
                    className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer"
                    title="Quick View Medicube Zero Pore"
                    aria-label="Quick View Medicube Zero Pore"
                  >
                    <span className="material-symbols-outlined text-[16px]">visibility</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. WEEKLY HOT DEALS & STEALS */}
      <section className="w-full py-8 md:py-10 bg-surface" id="featured-products">
        <div className="max-w-7xl mx-auto px-gutter">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4">
            <div>
              <div className="flex items-center gap-2 text-secondary mb-1">
                <span className="material-symbols-outlined text-[20px]">
                  local_fire_department
                </span>
                <span className="font-label-sm uppercase tracking-widest font-extrabold">
                  Limited Time Curations
                </span>
              </div>
              <h2 className="font-headline-lg text-primary-container font-extrabold">
                Weekly Hot Deals &amp; Steals
              </h2>
            </div>

            <div className="flex items-center gap-3 bg-secondary-fixed px-4 py-2 rounded-2xl shadow-sm shrink-0">
              <span className="material-symbols-outlined text-on-secondary-fixed text-[20px]">
                timer
              </span>
              <span className="font-label-md text-on-secondary-fixed font-bold">Ends in:</span>
              <div className="font-headline-sm font-extrabold text-on-secondary-fixed tracking-wider tabular-nums">
                {formattedTimer}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:gap-x-5 lg:gap-y-7">
            {weeklyHotDeals.map((product) => {
              const wished = isWishlisted(product.id);
              return (
                <article
                  key={product.id}
                  className="group relative flex flex-col justify-between gap-2 bg-transparent"
                >
                  <div className="flex flex-col gap-2">
                    <div className="relative w-full h-32 sm:h-36 lg:h-[144px] flex items-center justify-center overflow-hidden">
                      <span className="absolute top-0 left-0 z-10 bg-secondary text-on-secondary font-label-sm text-[8.5px] font-bold px-1.5 py-0.5 rounded-[2px]">
                        -{product.discountPercent ?? 15}% OFF
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        className="absolute top-0 right-0 z-10 w-6 h-6 flex items-center justify-center text-on-surface-variant hover:text-secondary transition-colors cursor-pointer"
                        title="Save to wishlist"
                        aria-label={`Save ${product.name} to wishlist`}
                      >
                        <span
                          className={`material-symbols-outlined text-[16px] ${
                            wished ? 'text-secondary' : ''
                          }`}
                          style={{ fontVariationSettings: wished ? "'FILL' 1" : "'FILL' 0" }}
                        >
                          favorite
                        </span>
                      </button>

                      <Link
                        to={`/product/${product.id}`}
                        className="w-full h-full flex items-center justify-center"
                      >
                        <ProductImage
                          src={product.images[0]}
                          alt={product.name}
                          brand={product.brand}
                          category={product.category}
                          className="object-contain mix-blend-multiply max-h-full max-w-full w-auto h-auto group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </Link>
                    </div>

                    <div className="flex flex-col gap-0.5">
                      <span className="font-label-sm text-[9.5px] text-on-surface-variant uppercase font-semibold tracking-wider block truncate">
                        {product.brand} • {product.originCountry}
                      </span>
                      <Link to={`/product/${product.id}`}>
                        <h3 className="font-sans text-[12px] sm:text-[12.5px] text-on-surface font-semibold leading-[1.35] line-clamp-2 group-hover:text-secondary transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="font-body-sm text-[11px] text-on-surface-variant line-clamp-1">
                        {product.shortSubtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      {product.discountPercent && (
                        <span className="font-label-md text-[12.5px] font-extrabold text-secondary tabular-nums">
                          {product.discountPercent}%
                        </span>
                      )}
                      <span className="font-headline-sm text-[14px] sm:text-[15px] text-primary font-extrabold tabular-nums">
                        {formatLkr(product.priceLkr)}
                      </span>
                      {product.originalPriceLkr && (
                        <span className="font-body-sm text-[10.5px] text-outline line-through tabular-nums">
                          {formatLkr(product.originalPriceLkr)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 text-on-surface-variant">
                      <span
                        className="material-symbols-outlined text-[12px] text-amber-500"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span className="font-label-sm text-[10.5px] font-bold text-on-surface tabular-nums">
                        {product.rating.toFixed(1)}
                      </span>
                      <span className="font-body-sm text-[10.5px] text-outline tabular-nums">
                        ({product.reviewCount})
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => openQuickView(product.id)}
                        className="w-full py-1.5 px-1 rounded-[2px] border border-outline-variant/60 text-on-surface font-label-md text-[10.5px] font-semibold hover:border-primary-container transition-colors text-center whitespace-nowrap cursor-pointer"
                      >
                        Quick View
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(product.id, 1)}
                        className="w-full py-1.5 px-1 rounded-[2px] border border-outline-variant/60 text-primary font-label-md text-[10.5px] font-bold hover:bg-primary-container hover:border-primary-container hover:text-on-primary transition-colors text-center flex items-center justify-center gap-0.5 whitespace-nowrap cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[12px]">
                          add_shopping_cart
                        </span>
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SHOP BY GLOBAL CATEGORIES (6-Card) */}
      <section className="w-full py-12 md:py-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
            <div>
              <span className="font-label-sm uppercase tracking-widest text-secondary font-bold">
                DISCOVER OUR AISLES
              </span>
              <h2 className="font-headline-lg text-primary-container font-extrabold mt-1">
                Shop By Global Categories
              </h2>
            </div>
            <p className="font-body-md text-on-surface-variant max-w-md mt-2 md:mt-0">
              Hand-inspected imports from Seoul, Tokyo, Guangzhou, and beyond. Verified authentic.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Category 1: Cosmetics & Skincare */}
            <Link
              to="/category/cosmetics-skincare"
              className="group relative rounded-3xl bg-surface-container-lowest p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div className="space-y-2 relative z-10">
                <span className="inline-block bg-secondary-fixed text-on-secondary-fixed font-label-sm text-[10px] uppercase font-bold px-3 py-1 rounded-full">
                  K-Beauty Icon
                </span>
                <h3 className="font-headline-md text-on-surface font-extrabold group-hover:text-secondary transition-colors">
                  Cosmetics &amp; Skincare
                </h3>
                <p className="font-body-sm text-on-surface-variant">
                  Serums, toners, sunscreens &amp; clinical creams direct from Korea.
                </p>
              </div>
              <div className="my-6 w-full h-44 rounded-2xl bg-surface-container-low flex items-center justify-center overflow-hidden p-2">
                <ProductImage
                  src="/assets/aistudio/screen_0936b717.png"
                  alt="Cosmetics and Skincare collection"
                  brand="Medicube"
                  className="object-contain h-full group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <span className="inline-flex items-center gap-2 font-label-md text-primary font-bold group-hover:text-secondary transition-colors">
                <span>Explore Skincare</span>
                <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </span>
            </Link>

            {/* Category 2: Food & Beverages */}
            <Link
              to="/category/food-beverages"
              className="group relative rounded-3xl bg-surface-container-lowest p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div className="space-y-2 relative z-10">
                <span className="inline-block bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-[10px] uppercase font-bold px-3 py-1 rounded-full">
                  Seoul Gourmet
                </span>
                <h3 className="font-headline-md text-on-surface font-extrabold group-hover:text-secondary transition-colors">
                  Food &amp; Beverages
                </h3>
                <p className="font-body-sm text-on-surface-variant">
                  Hot ramyun, sweet snacks, seaweed crisps &amp; authentic sauces.
                </p>
              </div>
              <div className="my-6 w-full h-44 rounded-2xl bg-surface-container-low flex items-center justify-center overflow-hidden p-2">
                <ProductImage
                  src="/assets/aistudio/screen_f6062203.png"
                  alt="Nongshim Neoguri Spicy Seafood Noodles"
                  brand="Nongshim"
                  className="object-contain h-full group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <span className="inline-flex items-center gap-2 font-label-md text-primary font-bold group-hover:text-secondary transition-colors">
                <span>Explore Gourmet Mart</span>
                <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </span>
            </Link>

            {/* Category 3: Korean Viral Beauty */}
            <Link
              to="/category/korean-products"
              className="group relative rounded-3xl bg-surface-container-lowest p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div className="space-y-2 relative z-10">
                <span className="inline-block bg-primary-fixed text-on-primary-fixed font-label-sm text-[10px] uppercase font-bold px-3 py-1 rounded-full">
                  Pore &amp; Glass Skin
                </span>
                <h3 className="font-headline-md text-on-surface font-extrabold group-hover:text-secondary transition-colors">
                  Korean Viral Beauty
                </h3>
                <p className="font-body-sm text-on-surface-variant">
                  TikTok &amp; Olive Young chart-topping clinical grade treatments.
                </p>
              </div>
              <div className="my-6 w-full h-44 rounded-2xl bg-surface-container-low flex items-center justify-center overflow-hidden p-2">
                <ProductImage
                  src="/assets/aistudio/screen_a90dcaf7.png"
                  alt="Medicube Zero Pore One Day Cream"
                  brand="Medicube"
                  className="object-contain h-full group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <span className="inline-flex items-center gap-2 font-label-md text-primary font-bold group-hover:text-secondary transition-colors">
                <span>Explore Viral Trends</span>
                <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </span>
            </Link>

            {/* Category 4: Health & Wellness */}
            <Link
              to="/category/health-beauty"
              className="group relative rounded-3xl bg-surface-container-lowest p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div className="space-y-2 relative z-10">
                <span className="inline-block bg-surface-container-high text-on-surface font-label-sm text-[10px] uppercase font-bold px-3 py-1 rounded-full">
                  Vitality &amp; Ginseng
                </span>
                <h3 className="font-headline-md text-on-surface font-extrabold group-hover:text-secondary transition-colors">
                  Health &amp; Wellness
                </h3>
                <p className="font-body-sm text-on-surface-variant">
                  Red Korean ginseng tonics, collagen sticks, and multivitamins.
                </p>
              </div>
              <div className="my-6 w-full h-44 rounded-2xl bg-surface-container-low flex items-center justify-center overflow-hidden p-2">
                <ProductImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnPyha_9rPIF-BR4FoHbKFS2gpqyUHecIMQrJIsV6jp9fEwbMqkBdIjiZdUeaahUx2FOAxqD9jjGLSn_eJoQSfNGIhVXc797NQHa-gxIk4tGw3eU3y2P9r5VLfgcfBih8OLOo4RoSZEFNVXhyFTZItkE9UvwhOHDp1hWuYTUl1e6CZPVTFc7TRBx9VQb2hhvXmuwD5znzmNdT4jJ-2JJK-DYqNCJWkrpxAAnivlyU"
                  alt="Korean Red Ginseng and collagen"
                  brand="HI OPPA"
                  category="Health & Wellness"
                  className="object-cover h-full w-full rounded-xl group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <span className="inline-flex items-center gap-2 font-label-md text-primary font-bold group-hover:text-secondary transition-colors">
                <span>Explore Wellness</span>
                <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </span>
            </Link>

            {/* Category 5: Fashion & Accessories */}
            <Link
              to="/category/fashion-accessories"
              className="group relative rounded-3xl bg-surface-container-lowest p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div className="space-y-2 relative z-10">
                <span className="inline-block bg-secondary-fixed text-on-secondary-fixed font-label-sm text-[10px] uppercase font-bold px-3 py-1 rounded-full">
                  Hongdae Trend
                </span>
                <h3 className="font-headline-md text-on-surface font-extrabold group-hover:text-secondary transition-colors">
                  Fashion &amp; Accessories
                </h3>
                <p className="font-body-sm text-on-surface-variant">
                  Seoul aesthetic tote bags, minimalist jewelry &amp; accessories.
                </p>
              </div>
              <div className="my-6 w-full h-44 rounded-2xl bg-surface-container-low flex items-center justify-center overflow-hidden p-2">
                <ProductImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDijVOzsT7Kzoab_38Cf-A3BNR8zZw7nWKgKiKcfgNU8ahb39cs_v9fkB-WQCMRXDCnDBvYXL9mGDqJqm4s8Q2Qx8J78-7DYwQ1VSxpHrdS2pWqytbxpH2kfTsnrVcl_brOoXHkOHJZ7wLTQUSJjax_M_nzW7vssvr1gbEL9SKWzTD14NTXelggl6mZIeH0IsFV5yHcEltJn_X8rqPQNscqHoYXSYDNUOsjqrFOK84"
                  alt="Korean fashion accessories"
                  brand="HI OPPA"
                  category="Fashion & Accessories"
                  className="object-cover h-full w-full rounded-xl group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <span className="inline-flex items-center gap-2 font-label-md text-primary font-bold group-hover:text-secondary transition-colors">
                <span>Explore Fashion</span>
                <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </span>
            </Link>

            {/* Category 6: Modern Electronics & Gadgets */}
            <Link
              to="/category/electronics"
              className="group relative rounded-3xl bg-surface-container-lowest p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div className="space-y-2 relative z-10">
                <span className="inline-block bg-primary-fixed text-on-primary-fixed font-label-sm text-[10px] uppercase font-bold px-3 py-1 rounded-full">
                  Global Curations
                </span>
                <h3 className="font-headline-md text-on-surface font-extrabold group-hover:text-secondary transition-colors">
                  Electronics &amp; Gadgets
                </h3>
                <p className="font-body-sm text-on-surface-variant">
                  Smart beauty tools, portable diffusers &amp; viral lifestyle desk tech.
                </p>
              </div>
              <div className="my-6 w-full h-44 rounded-2xl bg-surface-container-low flex items-center justify-center overflow-hidden p-2">
                <ProductImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAk3U-XyCRHgQ1CQKPpM_KGza8svg-SAG-XL_8CTGju14S1UCu5erGXUPs8UijDrbpvEowci6CGgLqOt8hANZ2HLH0jg8Lwbw7A1VrsBMlS3sJq0tjuTMdaOTCjp-2hCysNVXl6Gxoe_87Wua_xfUnQC_AujZ6KbWZqjYkF35tPZ5R_qVitwYvkvRejF0MzKP1eE-RrWXvqxzWJbpAYSgcPyA2e8Zh5q7b-cQFDY8E"
                  alt="Electronics and gadgets"
                  brand="HI OPPA"
                  category="Electronics"
                  className="object-cover h-full w-full rounded-xl group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <span className="inline-flex items-center gap-2 font-label-md text-primary font-bold group-hover:text-secondary transition-colors">
                <span>Explore Tech</span>
                <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. DISCOVER KOREAN BEAUTY */}
      <section className="w-full py-8 md:py-10 bg-surface" id="korean-skincare">
        <div className="max-w-7xl mx-auto px-gutter">
          <div className="text-center max-w-2xl mx-auto mb-5 space-y-1.5">
            <span className="font-label-sm uppercase tracking-widest text-secondary font-bold">
              K-BEAUTY EXCELLENCE
            </span>
            <h2 className="font-headline-lg text-primary-container font-extrabold">
              Discover Korean Beauty
            </h2>
            <p className="font-body-md text-on-surface-variant">
              Explore your favourite Korean skincare and beauty brands with HI OPPA. Guaranteed
              authentic batches direct from certified Korean distributors.
            </p>
          </div>

          {/* Interactive Brand Tab Selectors */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2.5 mb-4 no-scrollbar">
            {K_BEAUTY_TABS.map((tab) => {
              const active = activeBeautyBrand === tab.slug;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  onClick={() => setActiveBeautyBrand(tab.slug)}
                  className={`px-4 py-1.5 rounded-full font-label-md shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-primary-container text-on-primary font-bold shadow-sm'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface font-medium'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:gap-x-5 lg:gap-y-7">
            {beautyShowcase.map((product) => {
              const wished = isWishlisted(product.id);
              return (
                <article
                  key={product.id}
                  className="group bg-transparent flex flex-col justify-between gap-2"
                >
                  <div className="flex flex-col gap-2">
                    <div className="relative w-full h-32 sm:h-36 lg:h-[144px] flex items-center justify-center overflow-hidden">
                      <span
                        className={`absolute top-0 left-0 z-10 font-label-sm text-[8.5px] uppercase font-bold px-1.5 py-0.5 rounded-[2px] truncate ${
                          product.badgeTone === 'secondary'
                            ? 'bg-secondary text-on-secondary'
                            : product.badgeTone === 'tertiary'
                              ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                              : 'bg-primary-container text-on-primary'
                        }`}
                      >
                        {product.badgeText || 'K-Beauty'}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        className="absolute top-0 right-0 z-10 w-6 h-6 flex items-center justify-center text-on-surface-variant hover:text-secondary transition-colors shrink-0 cursor-pointer"
                        aria-label={`Save ${product.name} to wishlist`}
                      >
                        <span
                          className={`material-symbols-outlined text-[16px] ${
                            wished ? 'text-secondary' : ''
                          }`}
                          style={{ fontVariationSettings: wished ? "'FILL' 1" : "'FILL' 0" }}
                        >
                          favorite
                        </span>
                      </button>

                      <Link
                        to={`/product/${product.id}`}
                        className="w-full h-full flex items-center justify-center"
                      >
                        <ProductImage
                          src={product.images[0]}
                          alt={product.name}
                          brand={product.brand}
                          category={product.category}
                          className="object-contain mix-blend-multiply max-h-full max-w-full w-auto h-auto group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </Link>
                    </div>

                    <div className="flex flex-col gap-0.5">
                      <Link
                        to={`/brand/${product.brandSlug}`}
                        className="font-label-sm text-[9.5px] text-on-surface-variant uppercase font-semibold block truncate hover:text-secondary"
                      >
                        {product.brand} • {product.originCountry}
                      </Link>
                      <Link to={`/product/${product.id}`}>
                        <h3 className="font-sans text-[12px] sm:text-[12.5px] text-on-surface font-semibold leading-[1.35] line-clamp-2 group-hover:text-secondary transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="font-body-sm text-[11px] text-on-surface-variant line-clamp-1">
                        {product.shortSubtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      {product.discountPercent && (
                        <span className="font-label-md text-[12.5px] font-extrabold text-secondary tabular-nums">
                          {product.discountPercent}%
                        </span>
                      )}
                      <span className="font-headline-sm text-[14px] sm:text-[15px] text-primary font-extrabold tabular-nums">
                        {formatLkr(product.priceLkr)}
                      </span>
                      {product.originalPriceLkr && (
                        <span className="font-body-sm text-[10.5px] text-outline line-through tabular-nums">
                          {formatLkr(product.originalPriceLkr)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 text-on-surface-variant">
                      <span
                        className="material-symbols-outlined text-[12px] text-amber-500"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span className="font-label-sm text-[10.5px] font-bold text-on-surface tabular-nums">
                        {product.rating.toFixed(1)}
                      </span>
                      <span className="font-body-sm text-[10.5px] text-outline tabular-nums">
                        ({product.reviewCount})
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(product.id, 1)}
                      className="w-full py-1.5 px-2 rounded-[2px] border border-outline-variant/60 text-primary font-label-md text-[11px] font-bold hover:bg-primary-container hover:border-primary-container hover:text-on-primary transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[13px]">shopping_bag</span>
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Feature Banner for Medicube Brand */}
          <div className="mt-7 rounded-3xl bg-primary-container text-on-primary p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1 text-center md:text-left">
              <span className="font-label-sm uppercase tracking-wider text-secondary-fixed font-bold">
                Official Direct Pipeline
              </span>
              <h3 className="font-headline-lg font-extrabold">Medicube Clinical Dermocosmetics</h3>
              <p className="font-body-md text-on-primary-container max-w-xl">
                Experience clinical-grade K-Beauty formulas engineered for noticeable pore
                reduction, collagen replenishment, and deep glass-skin glow.
              </p>
            </div>
            <Link
              to="/brand/medicube"
              className="px-7 py-3 rounded-full bg-secondary text-on-secondary font-label-md font-bold shadow-md hover:bg-on-secondary-fixed-variant transition-colors shrink-0"
            >
              Explore All Medicube Products
            </Link>
          </div>
        </div>
      </section>

      {/* 5. AUTHENTIC KOREAN GOURMET & RAMYUN */}
      <section className="w-full py-8 md:py-10 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-5">
            <div>
              <div className="flex items-center gap-2 text-secondary mb-1">
                <span className="material-symbols-outlined text-[20px]">ramen_dining</span>
                <span className="font-label-sm uppercase tracking-widest font-bold">
                  Seoul Comfort Foods
                </span>
              </div>
              <h2 className="font-headline-lg text-primary-container font-extrabold">
                Authentic Korean Gourmet &amp; Ramyun
              </h2>
              <p className="font-body-md text-on-surface-variant max-w-xl mt-1">
                Indulge in the fiery broth, rich cheesy stir-fries, and iconic noodles beloved in
                Seoul street stalls and K-dramas.
              </p>
            </div>
            <Link
              to="/category/food-beverages"
              className="inline-flex items-center gap-2 font-label-md text-secondary font-bold hover:underline underline-offset-4 mt-4 md:mt-0"
            >
              <span>View All Korean Foods</span>
              <span className="material-symbols-outlined text-[16px]">east</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:gap-x-5 lg:gap-y-7">
            {noodleShowcase.map((product) => {
              const wished = isWishlisted(product.id);
              return (
                <article
                  key={product.id}
                  className="group bg-transparent flex flex-col justify-between gap-2"
                >
                  <div className="flex flex-col gap-2">
                    <div className="relative w-full h-32 sm:h-36 lg:h-[144px] flex items-center justify-center overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        className="absolute top-0 right-0 z-10 w-6 h-6 flex items-center justify-center text-on-surface-variant hover:text-secondary transition-colors cursor-pointer"
                        aria-label={`Save ${product.name} to wishlist`}
                      >
                        <span
                          className={`material-symbols-outlined text-[16px] ${
                            wished ? 'text-secondary' : ''
                          }`}
                          style={{ fontVariationSettings: wished ? "'FILL' 1" : "'FILL' 0" }}
                        >
                          favorite
                        </span>
                      </button>

                      <Link
                        to={`/product/${product.id}`}
                        className="w-full h-full flex items-center justify-center"
                      >
                        <ProductImage
                          src={product.images[0]}
                          alt={product.name}
                          brand={product.brand}
                          category={product.category}
                          className="object-contain mix-blend-multiply max-h-full max-w-full w-auto h-auto group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </Link>
                    </div>

                    <div className="flex flex-col gap-0.5">
                      <span className="font-label-sm text-[9.5px] text-on-surface-variant uppercase font-semibold block truncate">
                        {product.brand}
                      </span>
                      <Link to={`/product/${product.id}`}>
                        <h4 className="font-sans text-[12px] sm:text-[12.5px] text-on-surface font-semibold leading-[1.35] line-clamp-2 group-hover:text-secondary transition-colors">
                          {product.name}
                        </h4>
                      </Link>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      {product.discountPercent && (
                        <span className="font-label-md text-[12.5px] font-extrabold text-secondary tabular-nums">
                          {product.discountPercent}%
                        </span>
                      )}
                      <span className="font-headline-sm text-[14px] sm:text-[15px] text-primary font-extrabold tabular-nums">
                        {formatLkr(product.priceLkr)}
                      </span>
                      {product.originalPriceLkr && (
                        <span className="font-body-sm text-[10.5px] text-outline line-through tabular-nums">
                          {formatLkr(product.originalPriceLkr)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 text-on-surface-variant">
                      <span
                        className="material-symbols-outlined text-[12px] text-amber-500"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span className="font-label-sm text-[10.5px] font-bold text-on-surface tabular-nums">
                        {product.rating.toFixed(1)}
                      </span>
                      <span className="font-body-sm text-[10.5px] text-outline tabular-nums">
                        ({product.reviewCount})
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(product.id, 1)}
                      className="w-full py-1.5 px-2 rounded-[2px] border border-outline-variant/60 text-primary font-label-md text-[11px] font-bold hover:bg-primary-container hover:border-primary-container hover:text-on-primary transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[13px]">add</span>
                      <span>Quick Add</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. ONE DESTINATION: PRODUCTS FROM AROUND THE WORLD */}
      <section className="w-full py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-gutter">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="font-label-sm uppercase tracking-widest text-secondary font-bold">
              INTERNATIONAL TRADING HUBS
            </span>
            <h2 className="font-headline-lg text-primary-container font-extrabold">
              One Destination. Products From Around The World.
            </h2>
            <p className="font-body-md text-on-surface-variant">
              Curated directly through international procurement offices in Seoul, Guangzhou, and
              Colombo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              to="/category/korean-products"
              className="rounded-3xl bg-surface-container-lowest p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed mb-4">
                  <span className="material-symbols-outlined text-[24px]">flag</span>
                </div>
                <h3 className="font-headline-md text-on-surface font-bold">South Korea</h3>
                <span className="font-label-sm text-secondary font-bold uppercase tracking-wider block mt-1">
                  Flagship Sourcing
                </span>
                <p className="font-body-sm text-on-surface-variant mt-2 leading-relaxed">
                  Dermocosmetics from Gangnam, viral spicy noodles from Nongshim &amp; Migawon, and
                  clean beauty essences.
                </p>
              </div>
              <div className="pt-6">
                <span className="font-label-sm text-primary font-bold">
                  Explore Korean Hub →
                </span>
              </div>
            </Link>

            <Link
              to="/category/electronics"
              className="rounded-3xl bg-surface-container-lowest p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed mb-4">
                  <span className="material-symbols-outlined text-[24px]">hub</span>
                </div>
                <h3 className="font-headline-md text-on-surface font-bold">China &amp; East Asia</h3>
                <span className="font-label-sm text-secondary font-bold uppercase tracking-wider block mt-1">
                  Smart Lifestyle
                </span>
                <p className="font-body-sm text-on-surface-variant mt-2 leading-relaxed">
                  Trending aesthetic home gadgets, modern travel organizers, tea accessories, and
                  viral tech additions.
                </p>
              </div>
              <div className="pt-6">
                <span className="font-label-sm text-primary font-bold">
                  Explore Tech &amp; Lifestyle →
                </span>
              </div>
            </Link>

            <Link
              to="/about"
              className="rounded-3xl bg-surface-container-lowest p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed mb-4">
                  <span className="material-symbols-outlined text-[24px]">eco</span>
                </div>
                <h3 className="font-headline-md text-on-surface font-bold">Sri Lanka Curations</h3>
                <span className="font-label-sm text-secondary font-bold uppercase tracking-wider block mt-1">
                  HANGUK ECO TRADE
                </span>
                <p className="font-body-sm text-on-surface-variant mt-2 leading-relaxed">
                  Handpicked domestic premium items, sustainable daily essentials, and local
                  artisanal gifts.
                </p>
              </div>
              <div className="pt-6">
                <span className="font-label-sm text-primary font-bold">
                  Locally Dispatched Fast →
                </span>
              </div>
            </Link>

            <Link
              to="/shop"
              className="rounded-3xl bg-surface-container-lowest p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-surface-container-high flex items-center justify-center text-on-surface mb-4">
                  <span className="material-symbols-outlined text-[24px]">public</span>
                </div>
                <h3 className="font-headline-md text-on-surface font-bold">Global Selection</h3>
                <span className="font-label-sm text-secondary font-bold uppercase tracking-wider block mt-1">
                  International Drops
                </span>
                <p className="font-body-sm text-on-surface-variant mt-2 leading-relaxed">
                  Best-in-class international grooming, premium vitamins, and limited edition
                  worldwide collaborations.
                </p>
              </div>
              <div className="pt-6">
                <span className="font-label-sm text-primary font-bold">Shop Full Catalog →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. WHY DISCERNING SHOPPERS CHOOSE US */}
      <section className="w-full py-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter">
          <div className="rounded-3xl bg-surface-container-lowest p-8 md:p-12 shadow-sm">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <span className="font-label-sm uppercase tracking-widest text-secondary font-bold">
                THE HI OPPA PROMISE
              </span>
              <h2 className="font-headline-lg text-primary-container font-extrabold">
                Why Discerning Shoppers Choose Us
              </h2>
              <p className="font-body-md text-on-surface-variant">
                Reliability, transparent sourcing, and prompt Sri Lankan delivery back every single
                item we ship.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-secondary-fixed flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-[30px]">verified</span>
                </div>
                <h4 className="font-headline-sm text-on-surface font-bold">
                  100% Genuine Guaranteed
                </h4>
                <p className="font-body-sm text-on-surface-variant leading-relaxed">
                  Zero fakes or counterfeits. All products are verified by batch number and imported
                  from authorized brand distributors.
                </p>
              </div>

              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-primary-fixed flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined text-[30px]">local_shipping</span>
                </div>
                <h4 className="font-headline-sm text-on-surface font-bold">
                  Islandwide Fast Delivery
                </h4>
                <p className="font-body-sm text-on-surface-variant leading-relaxed">
                  Prompt door-to-door courier covering all 25 districts across Sri Lanka with
                  transparent order updates.
                </p>
              </div>

              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                  <span className="material-symbols-outlined text-[30px]">support_agent</span>
                </div>
                <h4 className="font-headline-sm text-on-surface font-bold">
                  Dedicated Dual Support
                </h4>
                <p className="font-body-sm text-on-surface-variant leading-relaxed">
                  Direct WhatsApp concierge line ({COMPANY_INFO.contacts.whatsappDisplay}) with
                  directors in Sri Lanka and procurement in Seoul.
                </p>
              </div>

              <div className="flex flex-col items-center text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-surface-container-high flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-[30px]">trending_up</span>
                </div>
                <h4 className="font-headline-sm text-on-surface font-bold">
                  Trendiest Global Finds
                </h4>
                <p className="font-body-sm text-on-surface-variant leading-relaxed">
                  We monitor Olive Young, TikTok, and Seoul convenience store trends to bring hot
                  products to Sri Lanka first.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PROMOTIONAL BUNDLE BANNER */}
      <section className="w-full py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-gutter">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-container via-primary-container to-secondary p-8 md:p-12 text-on-primary shadow-xl">
            <div className="relative z-10 max-w-2xl space-y-4">
              <span className="bg-tertiary-fixed text-on-tertiary-fixed font-label-sm font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
                Special Monthly Bundle
              </span>
              <h2 className="font-headline-lg md:font-display-lg font-extrabold text-on-primary leading-tight">
                The Seoul Discovery Box
              </h2>
              <p className="font-body-lg text-slate-200">
                Get an exclusive curated bundle: Medicube Pore Cream, 4 pack Carbo HOTDAK spicy
                noodles, and Anua calming sheet masks with FREE shipping on orders over LKR 15,000.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => addToCart('seoul-discovery-box', 1)}
                  className="px-8 py-3.5 rounded-full bg-surface-container-lowest text-primary font-label-lg font-bold shadow-md hover:bg-secondary-fixed transition-colors cursor-pointer"
                >
                  Claim Discovery Box • LKR 15,500
                </button>
                <span className="font-body-sm text-slate-300">Limited to 100 boxes this month</span>
              </div>
            </div>
            <div className="absolute right-0 bottom-0 opacity-15 md:opacity-25 pointer-events-none transform translate-x-12 translate-y-12">
              <span className="material-symbols-outlined text-[320px]">stars</span>
            </div>
          </div>
        </div>
      </section>

      {/* 9. VIP NEWSLETTER SUBSCRIPTION */}
      <section className="w-full py-16 bg-surface-container-lowest">
        <div className="max-w-4xl mx-auto px-gutter text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-secondary-fixed text-secondary flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-[28px]">mark_email_read</span>
          </div>
          <div className="space-y-2">
            <h2 className="font-headline-lg text-primary-container font-extrabold">
              Stay Closer to the World of HI OPPA.
            </h2>
            <p className="font-body-md text-on-surface-variant max-w-xl mx-auto">
              Be the first to know when new shipments arrive from Seoul. Receive member-only flash
              discount vouchers and trend guides directly in your inbox.
            </p>
          </div>
          <form
            onSubmit={handleSubscribe}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full sm:flex-1 px-5 py-3.5 rounded-full bg-surface-container-low text-on-surface font-body-sm placeholder:text-outline focus:outline-none focus:bg-surface-container-high transition-colors"
              aria-label="Email address for newsletter"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-primary-container text-on-primary font-label-md font-bold hover:bg-secondary transition-colors shrink-0 cursor-pointer"
            >
              Subscribe
            </button>
          </form>
          <p className="font-body-sm text-outline">
            We respect your privacy. Unsubscribe anytime. Operated by {COMPANY_INFO.legalCompanyName}.
          </p>
        </div>
      </section>
    </div>
  );
}
