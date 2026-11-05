import React from 'react';
import {
  Wrench,
  Crosshair,
  Warehouse,
  Activity,
  ShieldCheck,
  Disc,
  Clock,
  Truck,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { ServiceItem } from '../../shared/types';

interface ServicesSectionProps {
  services: ServiceItem[];
  onBookService: (service: ServiceItem) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onBookService
}) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Wrench': return <Wrench className="w-6 h-6 text-red-600" />;
      case 'Crosshair': return <Crosshair className="w-6 h-6 text-slate-800" />;
      case 'Warehouse': return <Warehouse className="w-6 h-6 text-emerald-600" />;
      case 'Activity': return <Activity className="w-6 h-6 text-blue-600" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-purple-600" />;
      case 'Disc': return <Disc className="w-6 h-6 text-amber-600" />;
      default: return <Wrench className="w-6 h-6 text-red-600" />;
    }
  };

  return (
    <section id="services-section" className="py-16 bg-slate-100/70 border-t border-slate-200 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-red-600 text-xs font-bold mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Profesyonel Atölye & Montaj Hizmetleri</span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight sm:text-4xl">
            Sadece Lastik Değil, <br />
            <span className="text-red-600">
              Kusursuz Sürüş ve Yol Güvenliği
            </span>
          </h2>
          <p className="mt-3 text-sm text-slate-600 font-medium">
            Son teknoloji lazerli rot balans cihazları, uzman teknisyen kadrosu ve iklimlendirmeli lastik oteli ile hizmetinizdeyiz.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl border border-slate-200 hover:border-red-500 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getIcon(service.iconName)}
                  </div>
                  {service.popular && (
                    <span className="bg-red-50 border border-red-200 text-red-700 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
                      Çok Tercih Edilen
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-black text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4 font-medium">
                  {service.shortDesc}
                </p>

                <div className="flex items-center gap-3 text-xs text-slate-500 mb-6 bg-slate-50 p-2.5 rounded-xl border border-slate-200 font-semibold">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Ortalama: <strong className="text-slate-800">{service.durationMinutes} dk</strong></span>
                  </div>
                  <span>•</span>
                  <span>Birim: {service.unit}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-500 font-bold block">Hizmet Bedeli</span>
                  <div className="text-xl font-black text-red-600 font-mono">
                    {service.pricePerUnit.toLocaleString('tr-TR')} ₺
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onBookService(service)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-red-600 hover:text-white text-slate-800 text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
                >
                  <span>Randevu Al</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Mobil Montaj / Vale Hizmeti Banner (Petlas Style Bold Red Accent) */}
        <div className="bg-white border-2 border-red-600/30 rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-md">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center shrink-0 border border-red-200">
              <Truck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-xl font-black text-slate-900">Mobil Montaj & Vale Hizmeti</h3>
                <span className="bg-red-600 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-full">
                  Çok Yakında
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed font-medium">
                İşinizden veya evinizden ayrılmayın! Donanımlı mobil montaj servis aracımız kapınıza gelsin ya da valemiz aracınızı alıp lastik değişimini ve rot-balansını tamamlayarak geri teslim etsin.
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <a
              href="https://wa.me/905420000000?text=Merhaba,%20Mobil%20Montaj%20ve%20Vale%20hizmetiniz%20hakkinda%20on%20bilgi%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs flex items-center gap-2 transition-all shadow-md shadow-red-600/20"
            >
              <span>Ön Bilgi Al & Kaydol</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
