import React from 'react';
import { QrCode, ShieldCheck } from 'lucide-react';

interface DynamicQrCodeProps {
  value: string;
  subTitle?: string;
  size?: number;
}

export const DynamicQrCode: React.FC<DynamicQrCodeProps> = ({
  value,
  subTitle = 'Peron Ekspres Giriş QR Kodu',
  size = 140
}) => {
  // Veriye dayalı deterministik sahte QR matrisi (0 ve 1'lerden oluşan görsel SVG deseni)
  const seed = value.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const matrixSize = 21; // 21x21 standart QR Versiyon 1 boyutu

  // QR köşe bulucuları (Finder patterns - 7x7)
  const isFinderPattern = (r: number, c: number) => {
    // Sol üst
    if (r < 7 && c < 7) return (r === 0 || r === 6 || c === 0 || c === 6) || (r >= 2 && r <= 4 && c >= 2 && c <= 4);
    // Sağ üst
    if (r < 7 && c >= matrixSize - 7) {
      const col = c - (matrixSize - 7);
      return (r === 0 || r === 6 || col === 0 || col === 6) || (r >= 2 && r <= 4 && col >= 2 && col <= 4);
    }
    // Sol alt
    if (r >= matrixSize - 7 && c < 7) {
      const row = r - (matrixSize - 7);
      return (row === 0 || row === 6 || c === 0 || c === 6) || (row >= 2 && row <= 4 && c >= 2 && c <= 4);
    }
    return null;
  };

  const cells = [];
  for (let r = 0; r < matrixSize; r++) {
    for (let c = 0; c < matrixSize; c++) {
      const finder = isFinderPattern(r, c);
      if (finder !== null) {
        if (finder) cells.push({ r, c, isDark: true });
      } else {
        // Pseudo-random data module
        const pseudoRand = Math.sin(seed * (r * matrixSize + c + 1)) * 10000;
        const isDark = (pseudoRand - Math.floor(pseudoRand)) > 0.48;
        if (isDark) cells.push({ r, c, isDark: true });
      }
    }
  }

  const cellSize = size / matrixSize;

  return (
    <div className="flex flex-col items-center justify-center p-3 bg-white border border-slate-200 rounded-2xl shadow-xs text-center">
      <div className="relative p-2 bg-white rounded-xl border border-slate-100 flex items-center justify-center">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="rounded-lg">
          <rect width={size} height={size} fill="#ffffff" />
          {cells.map((cell, idx) => (
            <rect
              key={idx}
              x={cell.c * cellSize}
              y={cell.r * cellSize}
              width={cellSize + 0.2}
              height={cellSize + 0.2}
              fill="#0f172a"
              rx={0.5}
            />
          ))}
          {/* Ortada küçük Petlas kırmızısı güvenlik logosu */}
          <circle cx={size / 2} cy={size / 2} r={cellSize * 2.2} fill="#ffffff" />
          <circle cx={size / 2} cy={size / 2} r={cellSize * 1.8} fill="#e30613" />
        </svg>
      </div>

      <div className="mt-2 text-center">
        <span className="text-[10px] font-black font-mono text-slate-800 tracking-wider block">
          {value}
        </span>
        <span className="text-[9px] text-slate-500 font-medium block">
          {subTitle}
        </span>
      </div>
    </div>
  );
};

