import React, { useState, useMemo, useEffect } from 'react';
import {
  MOCK_TIRES,
  MOCK_SERVICES,
  MOCK_TIRE_HOTEL_RECORDS
} from './data/mockData';
import {
  TireProduct,
  CartItem,
  TireHotelRecord,
  Appointment,
  ServiceItem,
  SeasonType
} from './types';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomeBannerSlider } from './components/storefront/HomeBannerSlider';
import { HeroSearchWidget } from './components/storefront/HeroSearchWidget';
import { ProductCard } from './components/storefront/ProductCard';
import { ProductDetailView } from './components/storefront/ProductDetailView';
import { PetlasCatalogPage } from './components/storefront/PetlasCatalogPage';
import { FilterSidebar, FilterState } from './components/storefront/FilterSidebar';
import { TireHotelQueryModal } from './components/storefront/TireHotelQueryModal';
import { PhotoConsultModal } from './components/storefront/PhotoConsultModal';
import { CartCheckoutModal } from './components/storefront/CartCheckoutModal';
import { ServicesSection } from './components/storefront/ServicesSection';
import { Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';

export default function App() {
  // Page Navigation State: 'home' | 'catalog' | 'detail'
  const [currentPage, setCurrentPage] = useState<'home' | 'catalog' | 'detail'>('home');

  // Core Data
  const [products] = useState<TireProduct[]>(MOCK_TIRES);
  const [hotelRecords] = useState<TireHotelRecord[]>(MOCK_TIRE_HOTEL_RECORDS);

  // Active Selected Product for Detail View (Reference Image 2)
  const [activeProductDetail, setActiveProductDetail] = useState<TireProduct | null>(null);

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Modals
  const [isPhotoConsultOpen, setIsPhotoConsultOpen] = useState<boolean>(false);
  const [isHotelModalOpen, setIsHotelModalOpen] = useState<boolean>(false);
  const [searchedPlate, setSearchedPlate] = useState<string>('');
  const [foundHotelRecord, setFoundHotelRecord] = useState<TireHotelRecord | null>(null);

  // Hero Search Active filter
  const [heroSearchActive, setHeroSearchActive] = useState<{
    width?: number;
    ratio?: number;
    rim?: number;
    carName?: string;
  } | null>(null);

  // Global Filters State
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    season: 'all',
    brands: [],
    dotYears: [],
    isEVReady: false,
    isRunFlat: false,
    isXL: false,
    minFuelRating: 'all',
    minWetGripRating: 'all',
    maxPrice: 9500,
    inStockOnly: false
  });

  const availableBrands = useMemo(() => {
    const brandSet = new Set<string>();
    products.forEach((p) => brandSet.add(p.brand));
    return Array.from(brandSet);
  }, [products]);

  // Filtered Products for Homepage preview (first 4 items)
  const filteredHomeProducts = useMemo(() => {
    return products.filter((p) => {
      if (heroSearchActive?.width && p.width !== heroSearchActive.width) return false;
      if (heroSearchActive?.ratio && p.ratio !== heroSearchActive.ratio) return false;
      if (heroSearchActive?.rim && p.rimDiameter !== heroSearchActive.rim) return false;
      if (filters.category !== 'all' && p.category !== filters.category) return false;
      if (filters.season !== 'all' && p.season !== filters.season) return false;
      return true;
    });
  }, [products, heroSearchActive, filters]);

  // Featured 4 Products on Homepage
  const featuredProducts = useMemo(() => {
    return filteredHomeProducts.slice(0, 4);
  }, [filteredHomeProducts]);

  // Navigation Helpers
  const parseRoute = (hash: string, tireList: TireProduct[]): {
    page: 'home' | 'catalog' | 'detail';
    product: TireProduct | null;
  } => {
    const clean = hash.replace(/^#\/?/, '').trim();
    if (!clean || clean === 'anasayfa' || clean === 'home') {
      return { page: 'home', product: null };
    }
    if (clean === 'katalog' || clean === 'catalog') {
      return { page: 'catalog', product: null };
    }
    if (clean.startsWith('detay-') || clean.startsWith('urun-')) {
      const prodId = clean.replace(/^(detay|urun)-/, '');
      const found = tireList.find((p) => p.id === prodId);
      if (found) {
        return { page: 'detail', product: found };
      }
    }
    return { page: 'home', product: null };
  };

  const navigateToHome = () => {
    setActiveProductDetail(null);
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.location.hash && window.location.hash !== '#' && window.location.hash !== '#anasayfa') {
      window.location.hash = 'anasayfa';
    }
  };

  const navigateToCatalog = () => {
    setActiveProductDetail(null);
    setCurrentPage('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.location.hash !== '#katalog') {
      window.location.hash = 'katalog';
    }
  };

  const navigateToDetail = (product: TireProduct) => {
    setActiveProductDetail(product);
    setCurrentPage('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const targetHash = `#detay-${product.id}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  };

  const navigateBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      navigateToHome();
    }
  };

  // Browser Back/Forward (popstate/hashchange) and initial URL Route Listener
  useEffect(() => {
    const handleRouteSync = () => {
      const { page, product } = parseRoute(window.location.hash, products);
      setCurrentPage(page);
      setActiveProductDetail(product);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (window.location.hash) {
      handleRouteSync();
    }

    window.addEventListener('hashchange', handleRouteSync);
    window.addEventListener('popstate', handleRouteSync);

    return () => {
      window.removeEventListener('hashchange', handleRouteSync);
      window.removeEventListener('popstate', handleRouteSync);
    };
  }, [products]);

  // Cart Handlers
  const handleAddToCart = (
    product: TireProduct,
    selectedDot: number,
    withAssembly: boolean,
    quantity: number = 4
  ) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (i) => i.product.id === product.id && i.selectedDot === selectedDot
      );
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.selectedDot === selectedDot
            ? { ...i, quantity: i.quantity + quantity, withAssembly }
            : i
        );
      }
      return [
        ...prev,
        {
          product,
          selectedDot,
          quantity,
          withAssembly,
          assemblyPricePerTire: 150
        }
      ];
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, selectedDot: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.selectedDot === selectedDot) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (productId: string, selectedDot: number) => {
    setCartItems((prev) =>
      prev.filter((i) => !(i.product.id === productId && i.selectedDot === selectedDot))
    );
  };

  const handleToggleAssembly = (productId: string, selectedDot: number) => {
    setCartItems((prev) =>
      prev.map((i) =>
        i.product.id === productId && i.selectedDot === selectedDot
          ? { ...i, withAssembly: !i.withAssembly }
          : i
      )
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Hero Search Handlers
  const handleSearchBySize = (width: number, ratio: number, rim: number, season?: SeasonType | 'all') => {
    setHeroSearchActive({ width, ratio, rim });
    if (season && season !== 'all') {
      setFilters((prev) => ({ ...prev, season }));
    }
    // Navigate directly into the catalog page
    navigateToCatalog();
  };

  const handleSearchByCar = (make: string, model: string, size: string) => {
    const match = size.match(/(\d+)\/(\d+)\s*R(\d+)/);
    if (match) {
      const [, w, r, rim] = match;
      setHeroSearchActive({
        width: Number(w),
        ratio: Number(r),
        rim: Number(rim),
        carName: `${make} ${model}`
      });
    }
    navigateToCatalog();
  };

  const handleSearchHotelByPlate = (plate: string, _last4Phone: string) => {
    setSearchedPlate(plate);
    setIsHotelModalOpen(true);
  };

  const handleNavbarNavigate = (sectionId: string) => {
    if (sectionId === 'catalog-section') {
      navigateToCatalog();
      return;
    }
    if (sectionId === 'hero-section') {
      navigateToHome();
      return;
    }
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      
      {/* Navbar */}
      <Navbar
        cartItems={cartItems}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenHotelLookup={() => {
          setSearchedPlate('');
          setIsHotelModalOpen(true);
        }}
        onOpenPhotoConsult={() => setIsPhotoConsultOpen(true)}
        onOpenAppointment={() => setIsCartOpen(true)}
        onNavigateSection={handleNavbarNavigate}
      />

      {/* Main Content Router */}
      <main className="flex-1">
        
        {/* PAGE 1: PRODUCT DETAIL PAGE (Reference Image 2) */}
        {currentPage === 'detail' && activeProductDetail && (
          <ProductDetailView
            product={activeProductDetail}
            onGoHome={navigateToHome}
            onGoCatalog={navigateToCatalog}
            onGoBack={navigateBack}
            onAddToCart={handleAddToCart}
          />
        )}

        {/* PAGE 2: STANDALONE PETLAS CATALOG PAGE (Reference Image 3: petlas.com.tr/tumu/otomobil) */}
        {currentPage === 'catalog' && (
          <PetlasCatalogPage
            products={products}
            onSelectProduct={navigateToDetail}
            onGoHome={navigateToHome}
            filters={filters}
            onFilterChange={setFilters}
            onResetFilters={() => {
              setHeroSearchActive(null);
              setFilters({
                category: 'all',
                season: 'all',
                brands: [],
                dotYears: [],
                isEVReady: false,
                isRunFlat: false,
                isXL: false,
                minFuelRating: 'all',
                minWetGripRating: 'all',
                maxPrice: 9500,
                inStockOnly: false
              });
            }}
            availableBrands={availableBrands}
          />
        )}

        {/* PAGE 3: HOMEPAGE (Banner Slider + Hero Search + Featured 4 Products + Services) */}
        {currentPage === 'home' && (
          <>
            {/* 1. Full-Width Animated Hero Slider (Starts with ana-slider11.jpg, then slides to ana-slider.jpg) */}
            <HomeBannerSlider
              onNavigateCatalog={navigateToCatalog}
              onOpenHotelLookup={() => {
                setSearchedPlate('');
                setIsHotelModalOpen(true);
              }}
              onOpenPhotoConsult={() => setIsPhotoConsultOpen(true)}
              onSelectSeason={(season) => {
                setFilters((prev) => ({ ...prev, season }));
                navigateToCatalog();
              }}
            />

            {/* 2. 3-Tab Search Selector */}
            <HeroSearchWidget
              onSearchBySize={handleSearchBySize}
              onSearchByCar={handleSearchByCar}
              onSearchHotelByPlate={handleSearchHotelByPlate}
              onOpenPhotoConsult={() => setIsPhotoConsultOpen(true)}
            />

            {/* Featured 4 Products on Homepage */}
            <section id="catalog-section" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 mb-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-600 text-xs font-bold mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Öne Çıkan Seçenekler</span>
                  </div>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                    Popüler Lastik Modelleri
                  </h2>
                  <p className="text-xs text-slate-500 font-medium">
                    En çok tercih edilen orijinal yerli ve distribütör garantili modeller.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={navigateToCatalog}
                  className="px-4 py-2 bg-white hover:bg-slate-50 text-red-600 border border-red-300 rounded-xl text-xs font-black flex items-center gap-1.5 shadow-xs transition-all active:scale-98"
                >
                  <span>Tüm Kataloğu Aç ({products.length} Model)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* 4 Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map((tire) => (
                  <ProductCard
                    key={tire.id}
                    product={tire}
                    onAddToCart={handleAddToCart}
                    onOpenDetails={navigateToDetail}
                  />
                ))}
              </div>

              {/* Prominent CTA Box to open the standalone Petlas Catalog Page */}
              <div className="mt-10 text-center">
                <div className="bg-white border-2 border-dashed border-red-300 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm hover:border-red-500 transition-all">
                  <div className="text-left">
                    <h3 className="text-base font-black text-slate-900">
                      Tüm Petlas, Lassa ve Distribütör Lastik Modellerini Keşfedin
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mt-1">
                      Otomobil, SUV, 4x4 ve Hafif Ticari segmentindeki tüm ebat ve desenler katalog sayfamızda.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={navigateToCatalog}
                    className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-600/25 transition-all active:scale-98"
                  >
                    <span>Tüm Ürünleri Gör (Yeni Sayfada Aç)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </section>

            {/* Workshop & Services Section */}
            <ServicesSection
              services={MOCK_SERVICES}
              onBookService={() => setIsCartOpen(true)}
            />
          </>
        )}

      </main>

      {/* Footer */}
      <Footer
        onOpenHotelLookup={() => {
          setSearchedPlate('');
          setIsHotelModalOpen(true);
        }}
        onOpenPhotoConsult={() => setIsPhotoConsultOpen(true)}
      />

      {/* MODALS */}
      <TireHotelQueryModal
        isOpen={isHotelModalOpen}
        onClose={() => setIsHotelModalOpen(false)}
        hotelRecords={hotelRecords}
        initialPlate={searchedPlate}
        onBookAppointment={() => setIsCartOpen(true)}
      />

      <PhotoConsultModal
        isOpen={isPhotoConsultOpen}
        onClose={() => setIsPhotoConsultOpen(false)}
      />

      <CartCheckoutModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onToggleAssembly={handleToggleAssembly}
        onClearCart={handleClearCart}
        onCompleteOrder={() => {}}
      />

    </div>
  );
}
