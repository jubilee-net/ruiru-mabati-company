import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  getAllProducts, getProductBySlug, getRelatedProducts, getSiteSettings, getCategoryBySlug,
} from '@/lib/content';
import AvailabilityBadge from '@/components/AvailabilityBadge';
import ProductBuy from '@/components/ProductBuy';
import ProductGallery from '@/components/ProductGallery';
import ProductCard from '@/components/ProductCard';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || '';

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: product.seoTitle || `${product.name} | Ruiru Mabati Factory`,
    description: product.seoDescription || product.description?.slice(0, 155),
  };
}

export default function ProductPage({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product || product.hidden) notFound();

  const settings = getSiteSettings();
  const category = getCategoryBySlug(product.category);
  const related = getRelatedProducts(product);

  const structuredData = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: [product.mainImage, ...(product.images || [])].filter(Boolean),
    sku: product.sku || undefined,
    brand: product.brand && product.brand !== 'PLACEHOLDER' ? { '@type': 'Brand', name: product.brand } : undefined,
    offers: product.price
      ? {
          '@type': product.variants && product.variants.length > 1 ? 'AggregateOffer' : 'Offer',
          priceCurrency: product.currency || 'KES',
          ...(product.variants && product.variants.length > 1
            ? {
                lowPrice: Math.min(...product.variants.map((v) => v.price)),
                highPrice: Math.max(...product.variants.map((v) => v.price)),
                offerCount: product.variants.length,
              }
            : { price: product.price }),
          availability:
            product.availability === 'available' ? 'https://schema.org/InStock'
            : product.availability === 'sold' ? 'https://schema.org/SoldOut'
            : 'https://schema.org/OutOfStock',
          url: SITE_URL ? `${SITE_URL}/products/${product.slug}/` : undefined,
        }
      : undefined,
  };

  return (
    <div className="container-x py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-steel-500">
        <Link href="/" className="hover:text-rust-600">Home</Link>
        {' / '}
        <Link href="/products/" className="hover:text-rust-600">Products</Link>
        {category ? (<>{' / '}<Link href={`/category/${category.slug}/`} className="hover:text-rust-600">{category.name}</Link></>) : null}
        {' / '}
        <span className="text-ink-950">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <ProductGallery images={[product.mainImage, ...(product.images || []).filter((i) => i !== product.mainImage)]} name={product.name} />
        </div>

        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <AvailabilityBadge availability={product.availability} />
            {product.featured ? <span className="badge bg-rust-500 text-ink-950">Popular</span> : null}
          </div>
          <h1 className="font-display text-3xl text-ink-950">{product.name}</h1>
          {product.sku ? <p className="mt-1 text-sm text-steel-500">SKU: {product.sku}</p> : null}

          <p className="mt-3 text-steel-700">{product.description}</p>

          <ProductBuy product={product} settings={settings} siteUrl={SITE_URL} />

          {product.attributes && product.attributes.length > 0 ? (
            <dl className="mt-8 grid grid-cols-2 gap-x-4 gap-y-2 rounded-lg border border-ink-800/10 bg-steel-100/40 p-4 text-sm">
              {product.attributes.map((a) => (
                <div key={a.label} className="contents">
                  <dt className="font-bold text-ink-950">{a.label}</dt>
                  <dd className="text-steel-700">{a.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          {product.deliveryAvailable ? (
            <p className="mt-4 text-sm text-steel-500">
              Delivery available — ask us for a delivery quote based on your location and order size. Free delivery countywide on orders of more than 30 pieces.
            </p>
          ) : null}

        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-16">
          <h2 className="font-display text-2xl text-ink-950">Related Products</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (<ProductCard key={p.slug} product={p} />))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
