import React, { useState, useMemo, useEffect } from 'react';
import { Routes, Route, useNavigate, useParams, Navigate } from 'react-router';
import {
  MOCK_TIRES,
  MOCK_SERVICES,
  MOCK_TIRE_HOTEL_RECORDS,
  MOCK_ORDERS
} from '../data/mockData';
import {
  fetchTires,
  saveOrderToApi,
  reviseOrderInApi
} from '../services/apiService';
import {
  TireProduct,
  CartItem,
  TireHotelRecord,
  SeasonType,
  OrderRecord
} from '../shared/types';
import { Navbar } from '../shared/layout/Navbar';
import { Footer } from '../shared/layout/Footer';
import { HomeBannerSlider } from '../features/search/HomeBannerSlider';
import { HeroSearchWidget } from '../features/search/HeroSearchWidget';
import { ProductCard } from '../features/catalog/ProductCard';
import { ProductDetailView } from '../features/detail/ProductDetailView';
import { PetlasCatalogPage } from '../features/catalog/PetlasCatalogPage';
import { FilterState } from '../features/catalog/FilterSidebar';
import { TireHotelQueryModal } from '../features/hotel/TireHotelQueryModal';
import { PhotoConsultModal } from '../features/consult/PhotoConsultModal';
import { CartCheckoutModal } from '../features/cart/CartCheckoutModal';
import { OrderTrackingModal } from '../features/orders/OrderTrackingModal';
import { VehicleServiceHistoryModal } from '../features/history/VehicleServiceHistoryModal';
import { WarrantyClaimModal } from '../features/warranty/WarrantyClaimModal';
import { TireComparisonModal } from '../features/comparison/TireComparisonModal';
import { ServicesSection } from '../features/services/ServicesSection';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function App() {
  const navigate = useNavigate();

  // Core Data
  const [products, setProducts] = useState<TireProduct[]>(MOCK_TIRES);
  const [hotelRecords] = useState<TireHotelRecord[]>(MOCK_TIRE_HOTEL_RECORDS);
  const [orders, setOrders] = useState<OrderRecord[]>(MOCK_ORDERS);

  // Canlı API'den katalog çekme (Fallback korumalı)
  useEffect(() => {
    fetchTires().then((liveTires) => {
      if (liveTires && liveTires.length > 0) {
        setProducts(liveTires);
      }
    });
  }, []);

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Modals
  const [isPhotoConsultOpen, setIsPhotoConsultOpen] = useState<boolean>(false);
  const [isHotelModalOpen, setIsHotelModalOpen] = useState<boolean>(false);
  const [isOrderTrackingOpen, setIsOrderTrackingOpen] = useState<boolean>(false);
  const [isServiceHistoryOpen, setIsServiceHistoryOpen] = useState<boolean>(false);
  const [isWarrantyOpen, setIsWarrantyOpen] = useState<boolean>(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState<boolean>(false);
  const [comparisonTireA, setComparisonTireA] = useState<TireProduct | null>(null);
  const [comparisonTireB, setComparisonTireB] = useState<TireProduct | null>(null);
  const [searchedPlate, setSearchedPlate] = useState<string>('');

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

  // Filtered Products for Homepage preview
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

  // Cart Handlers
  const handleAddToCart = (
    product: TireProduct,
    selectedDot: number,
    withAssembly: boolean,
    quantity: number = 4
  ) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (i) => i.product && i.product.id === product.id && i.selectedDot === selectedDot
      );
      if (existing) {
        return prev.map((i) =>
          i.product && i.product.id === product.id && i.selectedDot === selectedDot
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
          const match =
            (item.product && item.product.id === productId && item.selectedDot === selectedDot) ||
            (item.service && item.service.id === productId);
          if (match) {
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
      prev.filter((item) => {
        const match =
          (item.product && item.product.id === productId && item.selectedDot === selectedDot) ||
          (item.service && item.service.id === productId);
        return !match;
      })
    );
  };

  const handleToggleAssembly = (productId: string, selectedDot: number) => {
    setCartItems((prev) =>
      prev.map((i) =>
        i.product && i.product.id === productId && i.selectedDot === selectedDot
          ? { ...i, withAssembly: !i.withAssembly }
          : i
      )
    );
  };

  const handleBookService = (service: any) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.service?.id === service.id);
      if (existing) {
        return prev.map((i) =>
          i.service?.id === service.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: `srv-${service.id}`,
          itemType: 'service',
          service,
          quantity: 1,
          selectedDot: 2026,
          withAssembly: false,
          assemblyPricePerTire: 0
        }
      ];
    });
    setIsCartOpen(true);
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleSaveOrder = (newOrder: OrderRecord) => {
    setOrders((prev) => [newOrder, ...prev]);
    // Canlı API mevcutsa backend'e asenkron ilet (admin paneline anında düşmesi için)
    saveOrderToApi(newOrder);
  };

  const handleReviseOrder = (orderNumber: string, revisedData: Partial<OrderRecord>) => {
    setOrders((prev) =>
      prev.map((o) => (o.orderNumber === orderNumber ? { ...o, ...revisedData } : o))
    );
    // Canlı API mevcutsa revizyonu backend'e asenkron ilet
    reviseOrderInApi(orderNumber, revisedData);
  };

  // Hero Search Handlers
  const handleSearchBySize = (width: number, ratio: number, rim: number, season?: SeasonType | 'all') => {
    setHeroSearchActive({ width, ratio, rim });
    if (season && season !== 'all') {
      setFilters((prev) => ({ ...prev, season }));
    }
    const params = new URLSearchParams();
    params.set('width', String(width));
    params.set('ratio', String(ratio));
    params.set('rim', String(rim));
    if (season && season !== 'all') params.set('season', season);
    navigate(`/katalog?${params.toString()}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
      const params = new URLSearchParams();
      params.set('width', w);
      params.set('ratio', r);
      params.set('rim', rim);
      params.set('car', `${make} ${model}`);
      navigate(`/katalog?${params.toString()}`);
    } else {
      navigate('/katalog');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchHotelByPlate = (plate: string) => {
    setSearchedPlate(plate);
    setIsHotelModalOpen(true);
  };

  const handleNavbarNavigate = (sectionId: string) => {
    if (sectionId === 'catalog-section') {
      navigate('/katalog');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (sectionId === 'hero-section') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    navigate('/');
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleOpenComparison = (product: TireProduct) => {
    setComparisonTireA(product);
    // Aynı jant çapında veya katalogdaki farklı bir modeli karşılaştırma adayı olarak seç
    const candidate =
      products.find((p) => p.id !== product.id && p.rimDiameter === product.rimDiameter) ||
      products.find((p) => p.id !== product.id) ||
      null;
    setComparisonTireB(candidate);
    setIsComparisonOpen(true);
  };

  // Wrapper for product detail page
  const ProductDetailRoute = () => {
    const { id } = useParams<{ id: string }>();
    const foundProduct = products.find((p) => p.id === id);

    if (!foundProduct) {
      return <Navigate to="/katalog" replace />;
    }

    return (
      <ProductDetailView
        product={foundProduct}
        onGoHome={() => navigate('/')}
        onGoCatalog={() => navigate('/katalog')}
        onGoBack={() => navigate(-1)}
        onAddToCart={handleAddToCart}
        onOpenComparison={handleOpenComparison}
      />
    );
  };

  // Home Page Component
  const HomePage = () => (
    <>
      <HomeBannerSlider
        onNavigateCatalog={() => navigate('/katalog')}
        onOpenHotelLookup={() => {
          setSearchedPlate('');
          setIsHotelModalOpen(true);
        }}
        onOpenPhotoConsult={() => setIsPhotoConsultOpen(true)}
        onSelectSeason={(season) => {
          setFilters((prev) => ({ ...prev, season }));
          navigate('/katalog');
        }}
      />

      <HeroSearchWidget
        onSearchBySize={handleSearchBySize}
        onSearchByCar={handleSearchByCar}
        onSearchHotelByPlate={handleSearchHotelByPlate}
        onOpenPhotoConsult={() => setIsPhotoConsultOpen(true)}
      />

      <section id="catalog-section" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            onClick={() => navigate('/katalog')}
            className="px-4 py-2 bg-white hover:bg-slate-50 text-red-600 border border-red-300 rounded-xl text-xs font-black flex items-center gap-1.5 shadow-xs transition-all active:scale-98"
          >
            <span>Tüm Kataloğu Aç ({products.length} Model)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((tire) => (
            <ProductCard
              key={tire.id}
              product={tire}
              onAddToCart={handleAddToCart}
              onOpenDetails={(p) => navigate(`/urun/${p.id}`)}
            />
          ))}
        </div>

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
              onClick={() => navigate('/katalog')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-600/25 transition-all active:scale-98"
            >
              <span>Tüm Ürünleri Gör (Katalog)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <ServicesSection
        services={MOCK_SERVICES}
        onBookService={handleBookService}
      />
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      <Navbar
        cartItems={cartItems}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenHotelLookup={() => {
          setSearchedPlate('');
          setIsHotelModalOpen(true);
        }}
        onOpenPhotoConsult={() => setIsPhotoConsultOpen(true)}
        onOpenAppointment={() => setIsCartOpen(true)}
        onOpenOrderTracking={() => setIsOrderTrackingOpen(true)}
        onOpenServiceHistory={() => setIsServiceHistoryOpen(true)}
        onOpenWarranty={() => setIsWarrantyOpen(true)}
        onNavigateSection={handleNavbarNavigate}
      />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/katalog"
            element={
              <PetlasCatalogPage
                products={products}
                onSelectProduct={(p) => navigate(`/urun/${p.id}`)}
                onGoHome={() => navigate('/')}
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
                heroSearchActive={heroSearchActive}
                onClearHeroSearch={() => setHeroSearchActive(null)}
              />
            }
          />
          <Route path="/urun/:id" element={<ProductDetailRoute />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer
        onOpenHotelLookup={() => {
          setSearchedPlate('');
          setIsHotelModalOpen(true);
        }}
        onOpenPhotoConsult={() => setIsPhotoConsultOpen(true)}
        onOpenOrderTracking={() => setIsOrderTrackingOpen(true)}
        onOpenServiceHistory={() => setIsServiceHistoryOpen(true)}
        onOpenWarranty={() => setIsWarrantyOpen(true)}
      />

      {/* Modals */}
      <TireHotelQueryModal
        isOpen={isHotelModalOpen}
        onClose={() => setIsHotelModalOpen(false)}
        hotelRecords={hotelRecords}
        initialPlate={searchedPlate}
        onBookAppointment={() => setIsCartOpen(true)}
        availableProducts={products}
        onSelectNewTire={(tire, dot, qty) => {
          handleAddToCart(tire, dot, true, qty);
          setIsCartOpen(true);
        }}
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
        onSaveOrder={handleSaveOrder}
        onOpenTracking={(orderNo) => {
          setIsOrderTrackingOpen(true);
        }}
      />

      <OrderTrackingModal
        isOpen={isOrderTrackingOpen}
        onClose={() => setIsOrderTrackingOpen(false)}
        orders={orders}
        onReviseOrder={handleReviseOrder}
      />

      <VehicleServiceHistoryModal
        isOpen={isServiceHistoryOpen}
        onClose={() => setIsServiceHistoryOpen(false)}
        initialPlate={searchedPlate}
      />

      <WarrantyClaimModal
        isOpen={isWarrantyOpen}
        onClose={() => setIsWarrantyOpen(false)}
        initialPlate={searchedPlate}
      />

      <TireComparisonModal
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        tireA={comparisonTireA}
        tireB={comparisonTireB}
        onSelectTire={(p) => {
          setIsComparisonOpen(false);
          navigate(`/urun/${p.id}`);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
