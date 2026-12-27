'use client';

import { useState } from 'react';
import { formatKes, getNumbers, productWhatsAppMessage } from '@/lib/format';
import NumberPicker from './NumberPicker';
import { useCart } from './CartContext';

function trackClick(eventName, productName) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, { event_category: 'enquiry', event_label: productName });
  }
}

export default function ProductBuy({ product, settings, siteUrl }) {
  const { addItem } = useCart();
  const variants = product.variants || [];
  const [selected, setSelected] = useState(0);
  const variant = variants.length ? variants[selected] : null;
  const price = variant ? variant.price : product.price;
  const soldOrOos = product.availability === 'sold' || product.availability === 'out_of_stock';

  const callNumbers = getNumbers(settings, 'call');
  const waNumbers = getNumbers(settings, 'whatsapp');
  const orderMessage = productWhatsAppMessage(product, siteUrl, variant, 'order');
  const inquiryMessage = productWhatsAppMessage(product, siteUrl, variant, 'inquiry');

  const addToCart = () => {
    const item = variant
      ? { ...product, slug: `${product.slug}-${variant.short}`, name: `${product.name} (${variant.label})`, price: variant.price }
      : product;
    addItem(item, 1);
    trackClick('add_to_cart', item.name);
  };

  return (
    <div>
      <div className="mt-4 flex flex-wrap items-baseline gap-3">
        {price ? (
          <>
            <span className="text-3xl font-bold text-rust-600">{formatKes(price)}</span>
            {product.priceUnit ? <span className="text-sm text-steel-500">{product.priceUnit}</span> : null}
          </>
        ) : (
          <span className="text-xl font-bold text-steel-500">Call or WhatsApp for price</span>
        )}
      </div>

      {variants.length ? (
        <fieldset className="mt-5">
          <legend className="text-sm font-bold text-ink-950">Choose gauge</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {variants.map((v, i) => (
              <label
                key={v.short}
                className={`cursor-pointer rounded-md border-2 px-4 py-2 text-sm font-bold transition ${
                  i === selected ? 'border-rust-500 bg-rust-500/10 text-ink-950' : 'border-steel-300 text-steel-700 hover:border-rust-500'
                }`}
              >
                <input
                  type="radio"
                  name="gauge"
                  className="sr-only"
                  checked={i === selected}
                  onChange={() => setSelected(i)}
                />
                {v.label} &middot; {formatKes(v.price)}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      <div className="mt-8 space-y-3" id="order">
        <div className="flex flex-col gap-3 sm:flex-row">
          <NumberPicker
            numbers={waNumbers}
            kind="whatsapp"
            message={orderMessage}
            label="Order Now on WhatsApp"
            className="btn-whatsapp"
            wrapperClass="flex-1"
            onClick={() => trackClick('order_now_click', product.name)}
          />
          <NumberPicker
            numbers={waNumbers}
            kind="whatsapp"
            message={inquiryMessage}
            label="Send Inquiry"
            className="btn-primary"
            wrapperClass="flex-1"
            onClick={() => trackClick('inquiry_click', product.name)}
          />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            disabled={soldOrOos}
            onClick={addToCart}
            className="btn-outline flex-1 !border-ink-800/30 !text-ink-950 hover:!border-rust-500 hover:!text-rust-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {soldOrOos ? 'Currently Unavailable' : 'Add to Cart'}
          </button>
          <NumberPicker
            numbers={callNumbers}
            kind="call"
            label="Call Now"
            className="btn-outline !border-ink-800/30 !text-ink-950 hover:!border-rust-500 hover:!text-rust-600"
            wrapperClass="flex-1"
            onClick={() => trackClick('call_click', product.name)}
          />
        </div>
      </div>
    </div>
  );
}
