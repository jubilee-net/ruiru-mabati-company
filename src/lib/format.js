export function formatKes(amount) {
  if (amount === null || amount === undefined) return null;
  return `KSh ${Number(amount).toLocaleString('en-KE')}`;
}

export function toInternationalPhone(localNumber) {
  if (!localNumber) return '';
  const digits = String(localNumber).replace(/\D/g, '');
  if (digits.startsWith('254')) return `+${digits}`;
  if (digits.startsWith('0')) return `+254${digits.slice(1)}`;
  return `+254${digits}`;
}

export function buildWhatsAppLink(whatsappNumber, message) {
  const intl = toInternationalPhone(whatsappNumber).replace('+', '');
  const text = encodeURIComponent(message);
  return `https://wa.me/${intl}?text=${text}`;
}

export function variantLabel(variant) {
  return variant ? ` (${variant.label})` : '';
}

export function priceLines(product) {
  if (product.variants && product.variants.length) {
    return product.variants.map((v) => `${v.short || v.label}: ${formatKes(v.price)}${product.priceUnit ? ' ' + product.priceUnit : ''}`).join(', ');
  }
  return product.price ? `${formatKes(product.price)}${product.priceUnit ? ' ' + product.priceUnit : ''}` : '';
}

// kind: 'order' | 'inquiry'
export function productWhatsAppMessage(product, siteUrl, variant, kind = 'order') {
  const name = `${product.name}${variantLabel(variant)}`;
  const price = variant
    ? `${formatKes(variant.price)}${product.priceUnit ? ' ' + product.priceUnit : ''}`
    : priceLines(product);
  const priceText = price ? ` (listed at ${price})` : '';
  const base = kind === 'order'
    ? `Hello Ruiru Mabati Factory, I would like to order the ${name}${priceText}. Please confirm availability, quantity, colour and delivery options.`
    : `Hello Ruiru Mabati Factory, I would like to make an inquiry about the ${name}${priceText}. Please send me more details, the best price and delivery options.`;
  return siteUrl ? `${base} ${siteUrl}/products/${product.slug}/` : base;
}

export function getNumbers(settings, kind) {
  const keys = kind === 'call' ? ['phone', 'phone2', 'phone3'] : ['whatsapp', 'whatsapp2', 'whatsapp3'];
  const out = [];
  for (const k of keys) {
    const v = String((settings && settings[k]) || '').replace(/\s/g, '');
    if (v && !out.includes(v)) out.push(v);
  }
  return out;
}
