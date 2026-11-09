import React, { useState } from 'react';
import {
  X,
  Camera,
  MessageCircle,
  Upload,
  CheckCircle2,
  FileText
} from 'lucide-react';

interface PhotoConsultModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PhotoConsultModal: React.FC<PhotoConsultModalProps> = ({
  isOpen,
  onClose
}) => {
  const [photoSelected, setPhotoSelected] = useState<boolean>(false);
  const [photoType, setPhotoType] = useState<'license' | 'tire'>('license');
  const [userNote, setUserNote] = useState<string>('');

  if (!isOpen) return null;

  const whatsappMessage = encodeURIComponent(
    `Merhaba Usta, aracımın lastik ebadını tam bilmiyorum. ${photoType === 'license' ? 'Araç ruhsatımın' : 'Lastik yanağımın'} fotoğrafını paylaşıyorum. ${userNote ? 'Notum: ' + userNote : ''} Bana uygun ebat ve fiyat teklifi sunabilir misiniz?`
  );
  const whatsappUrl = `https://wa.me/905420000000?text=${whatsappMessage}`;

  const handleSendConsult = () => {
    // Canlı API varsa admin tarafındaki talep havuzuna düşmesi için kaydet
    fetch('http://localhost:5180/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'photo_consult',
        customerPhone: '0532 999 88 77',
        photoType,
        notes: userNote || 'Fotoğraflı usta danışma talebi',
        status: 'pending_review'
      })
    }).catch(() => {});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col text-slate-900">
        
        {/* Header */}
        <div className="p-6 pb-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center border border-emerald-200">
              <Camera className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">Ebadımı Bilmiyorum / Fotoğrafla Sor</h2>
              <p className="text-xs text-slate-500 font-medium">Ruhsat veya Lastik Yanağını Usta Ekibimize İletin</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Steps */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
              <span className="w-6 h-6 rounded-full bg-red-100 text-red-700 font-black text-xs inline-flex items-center justify-center mb-1">1</span>
              <p className="text-xs font-bold text-slate-900">Fotoğraf Çekin</p>
              <p className="text-[10px] text-slate-500 font-medium">Ruhsat veya lastik</p>
            </div>
            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
              <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-black text-xs inline-flex items-center justify-center mb-1">2</span>
              <p className="text-xs font-bold text-slate-900">WhatsApp'a Atın</p>
              <p className="text-[10px] text-slate-500 font-medium">Direkt usta hattı</p>
            </div>
            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-black text-xs inline-flex items-center justify-center mb-1">3</span>
              <p className="text-xs font-bold text-slate-900">5 Dk'da Teklif</p>
              <p className="text-[10px] text-slate-500 font-medium">En uygun 3 seçenek</p>
            </div>
          </div>

          {/* Photo Type */}
          <div>
            <label className="block text-xs font-black text-slate-800 uppercase tracking-wider mb-2">
              Ne Fotoğrafı Göndermek İstiyorsunuz?
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPhotoType('license')}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  photoType === 'license'
                    ? 'border-emerald-600 bg-emerald-50 text-slate-900 shadow-xs'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <FileText className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-bold">Araç Ruhsatı</span>
                </div>
                <span className="text-[10px] text-slate-500 font-medium block">
                  Lastik ebatları ve araç tipi
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPhotoType('tire')}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  photoType === 'tire'
                    ? 'border-emerald-600 bg-emerald-50 text-slate-900 shadow-xs'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Camera className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-bold">Lastik Yanağı</span>
                </div>
                <span className="text-[10px] text-slate-500 font-medium block">
                  Mevcut lastik üzerindeki yazılar
                </span>
              </button>
            </div>
          </div>

          {/* Upload Area */}
          <div
            onClick={() => setPhotoSelected(true)}
            className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
              photoSelected
                ? 'border-emerald-600 bg-emerald-50'
                : 'border-slate-300 bg-slate-50 hover:border-slate-400'
            }`}
          >
            {photoSelected ? (
              <div className="flex flex-col items-center">
                <CheckCircle2 className="w-9 h-9 text-emerald-600 mb-2" />
                <span className="text-xs font-bold text-slate-900">Fotoğraf Hazır! (fotograf_ornek.jpg)</span>
                <span className="text-[11px] text-slate-500 mt-0.5">Aşağıdaki butona tıklayarak WhatsApp üzerinden doğrudan ustamıza iletin</span>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <Upload className="w-8 h-8 text-slate-400 mb-2" />
                <span className="text-xs font-bold text-slate-800">Fotoğraf Seç veya Buraya Bırak</span>
                <span className="text-[10px] text-slate-500 mt-1">JPG, PNG, HEIC (Maks 10MB)</span>
              </div>
            )}
          </div>

          {/* User Note */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Eklemek İstediğiniz Not (Opsiyonel)
            </label>
            <input
              type="text"
              value={userNote}
              onChange={(e) => setUserNote(e.target.value)}
              placeholder="Örn: 4 adet bütçe dostu kışlık lastik arıyorum..."
              className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-600 shadow-xs"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 bg-slate-50 border-t border-slate-200">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleSendConsult}
            className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 transition-all active:scale-98"
          >
            <MessageCircle className="w-5 h-5 text-white" />
            <span>WhatsApp Destek Hattına Gönder</span>
          </a>
        </div>

      </div>
    </div>
  );
};
