import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Award,
  Snowflake,
  Clock
} from 'lucide-react';
import sliderImage1 from '../../assets/ana-slider11.jpg';
import sliderImage2 from '../../assets/ana-slider.jpg';

interface HomeBannerSliderProps {
  onNavigateCatalog: () => void;
  onOpenHotelLookup?: () => void;
  onOpenPhotoConsult?: () => void;
  onSelectSeason: (season: 'winter' | 'summer' | 'all_season') => void;
}

export const HomeBannerSlider: React.FC<HomeBannerSliderProps> = ({
  onNavigateCatalog,
  onSelectSeason
}) => {
  // Slide 0: ana-slider11.jpg (first banner as requested)
  // Slide 1: ana-slider.jpg (second banner sliding in next)
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  
  // Touch swipe handling
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const SLIDE_DURATION = 6000; // 6 seconds per slide

  const slides = [
    {
      id: 0,
      image: sliderImage1,
      badgeText: '🇹🇷 YERLİ ÜRETİM & DİSTRİBÜTÖR GÜVENCESİ',
      badgeIcon: Award,
      badgeColor: 'border-red-500/60 bg-red-950/70 text-red-200',
      titleLine1: 'Yolculuğa Güvenle Çıkın,',
      titleLine2: 'Aracınıza En Uygun Lastik Burada!',
      description:
        'Petlas, Lassa ve dünya lideri markalarda garantili güncel DOT üretim yılı ayrımı. 3 peron yetkili montaj, rot-balans ve peşin fiyatına taksit imkanıyla.',
      action: onNavigateCatalog
    },
    {
      id: 1,
      image: sliderImage2,
      badgeText: '❄️ ZORLU KIŞ ŞARTLARINA & KARA HAZIRLIK',
      badgeIcon: Snowflake,
      badgeColor: 'border-cyan-400/60 bg-slate-900/80 text-cyan-200',
      titleLine1: 'Kış Geliyor, Güvenliğinizi',
      titleLine2: 'Şansa Bırakmayın!',
      description:
        '3PMSF yasal kar tanesi sertifikalı kış lastikleriyle buzda ve karda test birincisi yol tutuşu. Uzman peron montajı, balans ve rot ayarı ile güvenli sürüş.',
      action: () => onSelectSeason('winter')
    }
  ];

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const handlePrev = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  // Auto-play timer
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      handleNext();
    }, SLIDE_DURATION);

    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  const activeSlideData = slides[currentSlide];

  return (
    <section
      className="relative w-full overflow-hidden bg-slate-950 select-none group cursor-pointer"
      onClick={activeSlideData.action}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Anasayfa Kampanya Banner Slider"
    >
      {/* Sliding Images Track */}
      <div
        className="flex transition-transform duration-700 ease-out w-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className="relative w-full min-w-full shrink-0 h-[460px] sm:h-[520px] md:h-[580px] lg:h-[620px] overflow-hidden"
          >
            {/* Background Image */}
            <img
              src={slide.image}
              alt={`Banner Görseli ${idx + 1}`}
              className="w-full h-full object-cover object-center filter brightness-95 transform scale-100 group-hover:scale-102 transition-transform duration-1000 ease-out"
              loading={idx === 0 ? 'eager' : 'lazy'}
            />

            {/* Gradient Overlays for optimal readability on left & dark mood */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 sm:via-slate-950/65 md:via-slate-950/50 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/30 pointer-events-none" />
          </div>
        ))}
      </div>

      {/* Floating Animated Text Content Overlay */}
      <div className="absolute inset-0 flex items-center z-10 pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div
            key={currentSlide}
            className="max-w-xl sm:max-w-2xl lg:max-w-3xl pointer-events-auto"
          >
            {/* 1. Animated Badge */}
            <div className="animate-banner-badge mb-3 sm:mb-4">
              <span
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-extrabold tracking-wide uppercase border backdrop-blur-md shadow-lg ${activeSlideData.badgeColor}`}
              >
                <activeSlideData.badgeIcon className="w-4 h-4 shrink-0 text-red-500 animate-pulse" />
                <span>{activeSlideData.badgeText}</span>
              </span>
            </div>

            {/* 2. Animated Main Heading */}
            <h1 className="animate-banner-title text-2xl sm:text-4xl md:text-5xl lg:text-5xl font-black text-white tracking-tight leading-tight sm:leading-none mb-3 sm:mb-4 drop-shadow-md">
              <span className="block text-slate-100">{activeSlideData.titleLine1}</span>
              <span className="block mt-1 sm:mt-2 text-transparent bg-clip-text bg-gradient-to-r from-white via-red-200 to-red-500 font-extrabold">
                {activeSlideData.titleLine2}
              </span>
            </h1>

            {/* 3. Animated Description */}
            <p className="animate-banner-desc text-xs sm:text-base md:text-lg text-slate-200/90 font-medium leading-relaxed max-w-xl drop-shadow-sm">
              {activeSlideData.description}
            </p>
          </div>
        </div>
      </div>

      {/* Prev / Next Arrow Controls */}
      <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2 sm:px-4 pointer-events-none z-20">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          aria-label="Önceki Banner"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-900/60 hover:bg-red-600 text-white border border-white/20 hover:border-red-600 flex items-center justify-center transition-all duration-200 pointer-events-auto backdrop-blur-md shadow-lg active:scale-90"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          aria-label="Sonraki Banner"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-900/60 hover:bg-red-600 text-white border border-white/20 hover:border-red-600 flex items-center justify-center transition-all duration-200 pointer-events-auto backdrop-blur-md shadow-lg active:scale-90"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      {/* Bottom Slider Indicators & Progress */}
      <div className="absolute bottom-4 sm:bottom-6 left-0 right-0 flex items-center justify-center gap-2 sm:gap-3 z-20 pointer-events-auto">
        {slides.map((s, idx) => {
          const isActive = currentSlide === idx;
          return (
            <button
              key={s.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setCurrentSlide(idx);
              }}
              aria-label={`Slide ${idx + 1}`}
              className={`relative h-2 sm:h-2.5 rounded-full transition-all duration-300 overflow-hidden ${
                isActive
                  ? 'w-10 sm:w-14 bg-red-600 shadow-md shadow-red-600/50'
                  : 'w-2.5 sm:w-3 bg-white/40 hover:bg-white/70'
              }`}
            >
              {isActive && !isPaused && (
                <div
                  className="absolute inset-0 bg-white/30 animate-[sliderProgress_6s_linear_infinite]"
                  style={{ animationDuration: `${SLIDE_DURATION}ms` }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Top Banner Tag Indicator (e.g. 1/2) */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/70 border border-white/15 backdrop-blur-md text-[11px] font-bold text-white/80">
        <Clock className="w-3 h-3 text-red-500" />
        <span>
          {currentSlide + 1} / {slides.length}
        </span>
      </div>
    </section>
  );
};
