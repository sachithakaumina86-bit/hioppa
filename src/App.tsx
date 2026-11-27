import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { QuickViewModal } from './components/QuickViewModal';
import { ToastNotification } from './components/ToastNotification';
import { StoreProvider } from './context/StoreContext';
import { AboutPage } from './pages/AboutPage';
import { AccountPage } from './pages/AccountPage';
import { CartPage } from './pages/CartPage';
import { CatalogPage } from './pages/CatalogPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { CosmeticsPage } from './pages/CosmeticsPage';
import { FoodBeveragesPage } from './pages/FoodBeveragesPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SearchPage } from './pages/SearchPage';
import { WishlistPage } from './pages/WishlistPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-surface text-on-surface antialiased">
          <Header />
          <main className="flex-1 pt-[104px] sm:pt-[114px] lg:pt-[144px]">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<CatalogPage mode="shop" />} />
              <Route path="/category/cosmetics-skincare" element={<CosmeticsPage />} />
              <Route path="/category/food-beverages" element={<FoodBeveragesPage />} />
              <Route path="/category/:categorySlug" element={<CatalogPage mode="category" />} />
              <Route path="/brand/:brandSlug" element={<CatalogPage mode="brand" />} />
              <Route path="/brands" element={<CatalogPage mode="brands-directory" />} />
              <Route path="/special-offers" element={<CatalogPage mode="special-offers" />} />
              <Route path="/product/:productId" element={<ProductDetailPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/account/orders" element={<AccountPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <CartDrawer />
          <QuickViewModal />
          <ToastNotification />
        </div>
      </StoreProvider>
    </BrowserRouter>
  );
}
