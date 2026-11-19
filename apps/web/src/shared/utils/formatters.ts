/**
 * Türk Plaka Formatlayıcı ve Doğrulayıcı
 * Örnek: "34lp2026" -> "34 LP 2026"
 */
export function formatPlate(raw: string): string {
  if (!raw) return '';
  const clean = raw.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  
  // İlk 2 hane il kodu (01-81)
  const cityMatch = clean.match(/^(\d{1,2})/);
  if (!cityMatch) return clean;
  
  const city = cityMatch[1];
  const rest = clean.slice(city.length);
  
  // Harf grubu (A - ZZZ)
  const letterMatch = rest.match(/^([A-Z]{1,3})/);
  if (!letterMatch) {
    return rest.length > 0 ? `${city} ${rest}` : city;
  }
  
  const letters = letterMatch[1];
  const digits = rest.slice(letters.length).replace(/\D/g, '');
  
  if (digits) {
    return `${city} ${letters} ${digits}`;
  }
  return `${city} ${letters}`;
}

export function isValidPlate(plate: string): boolean {
  const clean = plate.replace(/\s+/g, '').toUpperCase();
  // İl kodu (01-81) + 1-3 harf + 2-5 rakam
  const plateRegex = /^(0[1-9]|[1-7][0-9]|8[01])[A-Z]{1,3}\d{2,5}$/;
  return plateRegex.test(clean);
}

/**
 * Türk Telefon Numarası Formatlayıcı
 * Örnek: "05329998877" -> "0532 999 88 77"
 */
export function formatPhone(raw: string): string {
  if (!raw) return '';
  const digits = raw.replace(/\D/g, '');
  
  let formatted = digits;
  if (!formatted.startsWith('0') && formatted.length > 0) {
    formatted = '0' + formatted;
  }
  
  if (formatted.length > 11) {
    formatted = formatted.slice(0, 11);
  }
  
  const parts = [];
  if (formatted.length > 0) parts.push(formatted.slice(0, 4));
  if (formatted.length > 4) parts.push(formatted.slice(4, 7));
  if (formatted.length > 7) parts.push(formatted.slice(7, 9));
  if (formatted.length > 9) parts.push(formatted.slice(9, 11));
  
  return parts.join(' ');
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 11 && digits.startsWith('05');
}

/**
 * Sipariş Fiş Numarası Formatlayıcı
 * Örnek: "9812" -> "LP-2026-9812" veya "lp-2026-9812" -> "LP-2026-9812"
 */
export function formatOrderNumber(raw: string): string {
  if (!raw) return '';
  const clean = raw.trim().toUpperCase();
  if (/^\d{4}$/.test(clean)) {
    return `LP-2026-${clean}`;
  }
  return clean;
}

/**
 * Vergi Kimlik Numarası (VKN) / TCKN Formatlayıcı
 */
export function formatTaxNumber(raw: string, maxLength: number = 10): string {
  if (!raw) return '';
  return raw.replace(/\D/g, '').slice(0, maxLength);
}

/**
 * Para Formatlayıcı (TL)
 * Örnek: 2350 -> "2.350 ₺"
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0
  }).format(amount).replace('TRY', '₺');
}

