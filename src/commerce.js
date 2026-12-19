export function formatINR(value) {
  return '₹' + Math.round(Number(value) || 0).toLocaleString('en-IN');
}

export function percentOff(price, mrp) {
  if (!mrp || mrp <= 0) return 0;
  return Math.round((1 - price / mrp) * 100);
}

export function couponSavings(subtotal, coupon) {
  if (!coupon || subtotal < coupon.min) return 0;
  if (coupon.kind === 'flat') return Math.min(coupon.value, subtotal);
  return Math.min(Math.round(subtotal * coupon.value / 100), coupon.cap ?? Infinity);
}

export function deliveryFee(afterDiscounts) {
  return afterDiscounts > 999 ? 0 : 49;
}

export function isValidUpiId(value) {
  return /^[\w.-]{2,256}@[\w.-]{2,64}$/.test(String(value).trim());
}

export function detectCardBrand(value) {
  const digits = String(value).replace(/\D/g, '');
  if (digits.startsWith('4')) return 'VISA';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'MASTERCARD';
  if (/^(60|65|81|82|508)/.test(digits)) return 'RUPAY';
  return '';
}

export function passesLuhn(value) {
  const digits = String(value).replace(/\D/g, '');
  if (!digits) return false;
  let sum = 0;
  let doubleDigit = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i]);
    if (doubleDigit) { digit *= 2; if (digit > 9) digit -= 9; }
    sum += digit;
    doubleDigit = !doubleDigit;
  }
  return sum % 10 === 0;
}

export function isValidCard(card, now = new Date()) {
  const digits = String(card.number).replace(/\D/g, '');
  const [month, shortYear] = String(card.expiry).split('/').map(Number);
  if (digits.length !== 16 || !detectCardBrand(digits) || !passesLuhn(digits)) return false;
  if (!month || month < 1 || month > 12 || !shortYear) return false;
  if (String(card.cvv).replace(/\D/g, '').length !== 3 || String(card.name).trim().length < 2) return false;
  const year = 2000 + shortYear;
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1);
}

export function isCodEligible(amount) {
  return amount < 5000;
}

export function formatProductVariant(size, color) {
  const cleanSize = String(size || '').trim();
  const cleanColor = String(color || '').trim();
  return cleanColor ? `${cleanSize} · ${cleanColor}` : cleanSize;
}

export function parseProductVariant(value, sizes = [], colors = []) {
  const raw = String(value || '').trim();
  const separator = raw.indexOf(' · ');
  if (separator >= 0) {
    const size = raw.slice(0, separator).trim();
    const color = raw.slice(separator + 3).trim();
    if (sizes.includes(size) && colors.includes(color)) return { size, color };
  }
  return {
    size: sizes.includes(raw) ? raw : (sizes[0] || ''),
    color: colors[0] || ''
  };
}


export function adjustCartQuantity(cart, productId, variant, delta) {
  const target = cart.find(item => item.productId === productId && item.variant === variant);
  if (!target) return cart;
  const quantity = Number(target.qty) + Number(delta);
  if (!Number.isFinite(quantity) || quantity <= 0) {
    return cart.filter(item => item !== target);
  }
  return cart.map(item => item === target ? { ...item, qty: quantity } : item);
}
