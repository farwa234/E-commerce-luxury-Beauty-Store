export function formatPKR(amount: number): string {
  const rounded = Math.round(amount);
  return `Rs. ${rounded.toLocaleString('en-PK')}`;
}

export function calculateVolumePrice(basePrice: number, selectedVolume: string, defaultVolume: string): number {
  if (selectedVolume === defaultVolume) return basePrice;
  const parseMl = (vol: string): number => {
    const match = vol.match(/(\d+)/);
    return match ? parseInt(match[1], 10) : 50;
  };
  const baseMl = parseMl(defaultVolume);
  const targetMl = parseMl(selectedVolume);
  if (!baseMl || !targetMl || baseMl === targetMl) return basePrice;

  const ratio = targetMl / baseMl;
  const multiplier = ratio > 1 ? 1 + (ratio - 1) * 0.72 : Math.max(0.68, ratio * 1.12);
  return Math.round((basePrice * multiplier) / 50) * 50;
}

export function validatePakistanPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s-]/g, '');
  return /^03\d{9}$/.test(cleaned) || /^\+923\d{9}$/.test(cleaned);
}

export function formatPakistanPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('03') && digits.length > 4) {
    return `${digits.slice(0, 4)}-${digits.slice(4, 11)}`;
  }
  return raw;
}

export function generateOrderId(): string {
  const year = new Date().getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `#TL-${year}-${suffix}`;
}

export const FREE_SHIPPING_THRESHOLD = 5000;
export const STANDARD_SHIPPING_FEE = 250;

export function calculateShipping(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
}
