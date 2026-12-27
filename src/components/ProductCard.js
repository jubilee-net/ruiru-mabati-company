'use client';

import Link from 'next/link';
import { formatKes, productWhatsAppMessage } from '@/lib/format';
import AvailabilityBadge from './AvailabilityBadge';
import NumberPicker from './NumberPicker';
import { useNumbers } from './NumbersContext';

function track(eventName, productName) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, { event_category: 'enquiry', event_label: productName });
  }
}

export default function ProductCard({ product }) {
  const { whatsapp } = useNumbers();
  const variants = product.variants || [];
  const orderMessage = productWhatsAppMessage(product, '', null, 'order');
  const inquiryMessage = productWhatsAppMessage(product, '', null, 'inquiry');

  return (
    <div className="group flex flex-col rounded-lg border border-ink-800/10 bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/products/${product.slug}/`} className="relative block aspect-[4/3] overflow-hidden rounded-t-lg bg-ink-900">
        <img
          src={product.mainImage}
          alt={product.imageAlt || product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-2 top-2 flex flex-wrap gap-1">
          <AvailabilityBadge availability={product.availability} />
          {product.featured ? <span className="badge bg-rust-500 text-ink-950">Popular</span> : null}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <Link href={`/products/${product.slug}/`}>
          <p className="text-xs uppercase tracking-wide text-steel-500">{product.subcategory || product.category}</p>
          <h3 className="mt-1 font-display text-base leading-snug text-ink-950">{product.name}</h3>
        </Link>
        {product.description ? (
          <p className="mt-1 line-clamp-2 text-sm text-steel-500">{product.description}</p>
        ) : null}

        <div className="mt-auto pt-3">
          {variants.length ? (
            <ul className="space-y-1 text-sm">
              {variants.map((v) => (
                <li key={v.short} className="flex items-baseline justify-between gap-2 border-b border-steel-100 pb-1 last:border-0">
                  <span className="font-semibold text-ink-950">{v.short}</span>
                  <span>
                    <span className="font-bold text-rust-600">{formatKes(v.price)}</span>
                    {product.priceUnit ? <span className="ml-1 text-xs text-steel-500">{product.priceUnit}</span> : null}
                  </span>
                </li>
              ))}
            </ul>
          ) : product.price ? (
            <p>
              <span className="text-lg font-bold text-rust-600">{formatKes(product.price)}</span>
              {product.priceUnit ? <span className="ml-1 text-xs text-steel-500">{product.priceUnit}</span> : null}
            </p>
          ) : (
            <p className="text-sm font-bold text-steel-500">Call or WhatsApp for price</p>
          )}
        </div>

        <div className="mt-4 flex gap-2">
          <NumberPicker
            numbers={whatsapp}
            kind="whatsapp"
            message={orderMessage}
            label="Order Now"
            className="btn-whatsapp !px-2 !py-2 !text-xs whitespace-nowrap"
            wrapperClass="flex-1"
            up
            onClick={() => track('order_now_click', product.name)}
          />
          <NumberPicker
            numbers={whatsapp}
            kind="whatsapp"
            message={inquiryMessage}
            label="Send Inquiry"
            className="btn-primary !px-2 !py-2 !text-xs whitespace-nowrap"
            wrapperClass="flex-1"
            up
            align="right"
            onClick={() => track('inquiry_click', product.name)}
          />
        </div>
      </div>
    </div>
  );
}
