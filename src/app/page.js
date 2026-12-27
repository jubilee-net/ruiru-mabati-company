import Link from 'next/link';
import { getVisibleCategories, getPublicProducts, getSiteSettings, getPageContent } from '@/lib/content';
import { getNumbers } from '@/lib/format';
import NumberPicker from '@/components/NumberPicker';
import ProductCard from '@/components/ProductCard';

export default function HomePage() {
  const settings = getSiteSettings();
  const categories = getVisibleCategories();
  const products = getPublicProducts();
  const about = getPageContent('about') || {};
  const callNumbers = getNumbers(settings, 'call');
  const waNumbers = getNumbers(settings, 'whatsapp');
  const waMessage = 'Hello Ruiru Mabati Factory, I would like to enquire about your mabati and roofing products.';

  const heroImages = {
    'mabati-sheets': '/images/branding/hero-stacks.jpg',
    'tile-profile': '/images/products/romantile-red.jpg',
    'roofing-accessories': '/images/products/acc-screws.jpg',
  };

  return (
    <>
      {/* Stacked hero banners — one per flagship category */}
      {categories.slice(0, 3).map((cat, i) => (
        <section key={cat.slug} className="relative overflow-hidden bg-ink-950 text-white">
          <img
            src={heroImages[cat.slug] || cat.image}
            alt={cat.name}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink-950/45 sm:bg-gradient-to-r sm:from-ink-950/80 sm:via-ink-950/40 sm:to-transparent" />
          <div className="container-x relative flex min-h-[360px] flex-col justify-center gap-4 py-16">
            {i === 0 && (
              <img
                src="/images/branding/logo.png"
                alt="Ruiru Mabati Factory logo"
                className="mb-2 h-28 w-auto self-start rounded-lg bg-white p-2 shadow-lg sm:h-40"
              />
            )}
            <h1 className="font-display text-3xl uppercase leading-tight drop-shadow sm:text-4xl">
              {i === 0 ? 'Quality Mabati & Roofing, Direct From The Factory' : cat.name}
            </h1>
            <p className="max-w-xl text-lg text-white drop-shadow sm:text-steel-300">
              {i === 0
                ? 'Box profile, corrugated, aluzinc and tile-profile mabati in every gauge and colour, plus roofing nails, washers and screws. Order on WhatsApp.'
                : cat.description}
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <Link href={`/category/${cat.slug}/`} className="btn-primary">
                {i === 0 ? 'View All Products' : `View ${cat.name}`}
              </Link>
              {i === 0 && (
                <NumberPicker numbers={waNumbers} kind="whatsapp" message={waMessage} label="Order on WhatsApp" className="btn-whatsapp" />
              )}
            </div>
          </div>
        </section>
      ))}

      {/* Shop by category */}
      <section className="container-x pt-16">
        <h2 className="font-display text-2xl text-ink-950 sm:text-3xl">Shop by Category</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}/`}
              className="group relative block aspect-[4/3] overflow-hidden rounded-lg bg-ink-950"
            >
              <img src={cat.image} alt="" className="absolute inset-0 h-full w-full object-cover transition group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/85 to-transparent p-3 text-sm font-bold uppercase tracking-wide text-white">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Full product grid */}
      <section id="products" className="container-x py-16">
        <div className="mb-8">
          <h2 className="font-display text-2xl text-ink-950 sm:text-3xl">Our Mabati & Roofing Products</h2>
          <p className="mt-2 max-w-2xl text-steel-500">
            Prices are per metre. Press Order Now to order on WhatsApp, or Send Inquiry to ask about a product.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/products/" className="text-sm font-bold text-rust-600 hover:underline">
            See full product specifications &rarr;
          </Link>
        </div>
      </section>

      {/* Colours */}
      <section className="container-x pb-4">
        <div className="grid items-center gap-8 rounded-xl bg-white p-6 shadow-sm ring-1 ring-ink-800/10 md:grid-cols-2">
          <img src="/images/branding/colour-board.jpg" alt="Mabati colour samples" className="aspect-[4/3] w-full rounded-lg object-cover" loading="lazy" />
          <div>
            <h2 className="font-display text-2xl text-ink-950 sm:text-3xl">Available in many colours</h2>
            <p className="mt-3 text-steel-700">
              Choose from blue, red, green, brown, black, teal, dark red and more. Tell us your colour, gauge and
              length when you order on WhatsApp and we will confirm stock.
            </p>
            <div className="mt-5">
              <NumberPicker numbers={waNumbers} kind="whatsapp" message="Hello Ruiru Mabati Factory, which colours do you have in stock?" label="Ask About Colours" className="btn-whatsapp" />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-steel-100/40 py-16">
        <div className="container-x max-w-3xl text-center">
          <h2 className="font-display text-2xl text-ink-950 sm:text-3xl">About {settings.businessName}</h2>
          <p className="mt-4 text-steel-700">
            {about.whoWeAre || settings.businessDescription}
          </p>
          <p className="mt-3 text-steel-700">{about.whatWeSupply}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs font-bold uppercase tracking-wide">
            <span className="rounded-full border border-rust-500 px-4 py-2 text-rust-600">Countrywide Delivery</span>
            <span className="rounded-full border border-rust-500 px-4 py-2 text-rust-600">Order via WhatsApp</span>
            <span className="rounded-full border border-rust-500 px-4 py-2 text-rust-600">Factory Direct</span>
          </div>
          <Link href="/about/" className="mt-6 inline-block text-sm font-bold text-rust-600 hover:underline">
            Learn more about us &rarr;
          </Link>
        </div>
      </section>

      {/* CTA strip */}
      <section className="container-x py-16">
        <div className="rounded-xl bg-ink-950 px-8 py-12 text-center text-white">
          <h2 className="font-display text-2xl sm:text-3xl">Need mabati for your next project?</h2>
          <p className="mx-auto mt-3 max-w-xl text-steel-300">
            Chat with us on WhatsApp for current prices, availability and delivery options.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <NumberPicker numbers={waNumbers} kind="whatsapp" message={waMessage} label="Order on WhatsApp" className="btn-whatsapp" up />
            <NumberPicker numbers={callNumbers} kind="call" label="Call Now" className="btn-outline" up />
          </div>
        </div>
      </section>
    </>
  );
}
