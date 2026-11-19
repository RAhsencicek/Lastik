import React, { useState, useEffect } from 'react';
import {
  X,
  Search,
  Wrench,
  Calendar,
  Gauge,
  UserCheck,
  Printer,
  Car,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  FileSpreadsheet,
  Clock
} from 'lucide-react';
import { ServiceLog } from '../../shared/types';
import { formatPlate } from '../../shared/utils/formatters';
import { fetchServiceHistory } from '../../services/apiService';

interface VehicleServiceHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlate?: string;
}

export const VehicleServiceHistoryModal: React.FC<VehicleServiceHistoryModalProps> = ({
  isOpen,
  onClose,
  initialPlate = ''
}) => {
  const [plateInput, setPlateInput] = useState<string>(initialPlate || '34 LP 2026');
  const [historyLogs, setHistoryLogs] = useState<ServiceLog[]>([]);
  const [searchedPlate, setSearchedPlate] = useState<string>('');
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Tarayıcı hafızasındaki son plaka
  const savedPlate = localStorage.getItem('lp_plate_number') || '34 LP 2026';

  useEffect(() => {
    if (isOpen) {
      const defaultPlate = initialPlate || savedPlate;
      setPlateInput(defaultPlate);
      handleSearch(defaultPlate);
    }
  }, [isOpen]);

  const handleSearch = async (plateToSearch?: string) => {
    const target = (plateToSearch || plateInput).trim();
    if (!target) return;

    setIsLoading(true);
    setSearchedPlate(target.toUpperCase());
    setHasSearched(true);

    try {
      const results = await fetchServiceHistory(target);
      setHistoryLogs(results);
    } catch {
      setHistoryLogs([]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col text-slate-900">
        
        {/* Header */}
        <div className="p-6 pb-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center border border-blue-200">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">Araç Dijital Servis Karnesi</h2>
              <p className="text-xs text-slate-500 font-medium">Plaka Bazlı Peron İşlemleri, Balans, Rot & Kilometre Geçmişi (CRM)</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-6 pb-3 bg-white border-b border-slate-100">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
            className="flex flex-col sm:flex-row gap-2"
          >
            <div className="relative flex-1">
              <Car className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Örn: 34 LP 2026"
                value={plateInput}
                onChange={(e) => setPlateInput(formatPlate(e.target.value))}
                className="w-full bg-slate-50 border border-slate-300 rounded-2xl pl-11 pr-4 py-3 text-xs font-mono font-black uppercase text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white shadow-xs"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 transition-all cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>{isLoading ? 'Sorgulanıyor...' : 'Karnemi Getir'}</span>
            </button>
          </form>

          {/* Hızlı Seçim Rozetleri */}
          <div className="flex items-center gap-2 mt-3 text-xs flex-wrap">
            <span className="text-[11px] text-slate-400 font-semibold">Örnek Plakalar:</span>
            {['34 LP 2026', '34 ABC 789'].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setPlateInput(p);
                  handleSearch(p);
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 font-mono text-[11px] font-bold border border-slate-200 transition-colors cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Modal Body / History List */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 bg-slate-50/50">
          {hasSearched && (
            <>
              {historyLogs.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8">
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                    <Car className="w-7 h-7" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-800">Kayıtlı Servis Geçmişi Bulunamadı</h3>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto font-medium">
                    <strong className="text-slate-700">{searchedPlate}</strong> plakalı araç için henüz bir servis iş emri kaydı bulunmuyor. İlk randevunuzu web sitemizden alabilirsiniz.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  
                  {/* Summary Header Card */}
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-base font-black text-slate-900 font-mono">
                          {searchedPlate}
                        </span>
                        <span className="bg-blue-100 text-blue-800 border border-blue-200 px-2 py-0.5 rounded-full text-[10px] font-extrabold">
                          Onaylı LastikPoint Servis Karnesi
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 font-medium">
                        Toplam <strong>{historyLogs.length} Servis Ziyareti</strong> • Son Giriş: {historyLogs[0]?.date}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer self-stretch sm:self-auto justify-center"
                    >
                      <Printer className="w-3.5 h-3.5 text-slate-600" />
                      <span>Karnemi Yazdır</span>
                    </button>
                  </div>

                  {/* Timeline */}
                  <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
                    {historyLogs.map((log, index) => (
                      <div key={log.id} className="relative group">
                        
                        {/* Timeline Node Dot */}
                        <div className={`absolute -left-6 top-1 w-5 h-5 rounded-full border-2 border-white flex items-center justify-center shadow-xs ${
                          index === 0 ? 'bg-blue-600 text-white ring-4 ring-blue-100' : 'bg-slate-300'
                        }`}>
                          {index === 0 ? <CheckCircle2 className="w-3 h-3" /> : <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>

                        {/* Card */}
                        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-black text-slate-900">
                                {log.date}
                              </span>
                              <span className="text-slate-300">•</span>
                              <div className="flex items-center gap-1 text-slate-600 text-[11px] font-mono font-bold">
                                <Gauge className="w-3.5 h-3.5 text-slate-400" />
                                <span>{log.mileage.toLocaleString('tr-TR')} km</span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-1 text-[11px] text-slate-600 font-medium">
                                <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                                <span>{log.technician}</span>
                              </div>
                              <span className="text-slate-300">•</span>
                              <span className="text-xs font-black font-mono text-slate-900">
                                {log.totalAmount.toLocaleString('tr-TR')} ₺
                              </span>
                            </div>
                          </div>

                          {/* Operations */}
                          <div>
                            <span className="text-[10px] font-black uppercase text-slate-400 block mb-1.5">
                              Yapılan İşlemler & Parçalar
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {log.operationsPerformed.map((op, i) => (
                                <span
                                  key={i}
                                  className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium"
                                >
                                  {op}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Tires Mounted */}
                          {log.tiresMounted && (
                            <div className="flex items-center gap-2 text-xs bg-red-50/70 border border-red-100 p-2.5 rounded-xl text-red-900">
                              <ShieldCheck className="w-4 h-4 text-red-600 shrink-0" />
                              <span className="font-semibold">
                                Montaj Yapılan Lastik: <strong>{log.tiresMounted}</strong> {log.dotYear ? `(DOT ${log.dotYear})` : ''}
                              </span>
                            </div>
                          )}

                          {/* Notes */}
                          {log.notes && (
                            <p className="text-[11px] text-slate-600 italic bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                              "{log.notes}"
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <p className="text-[11px] text-slate-500 font-medium">
            Veriler LastikPoint Atölye ve Plaka CRM veritabanından doğrulanmıştır.
          </p>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            Kapat
          </button>
        </div>

      </div>
    </div>
  );
};

