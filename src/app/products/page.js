import { getPublicProducts, getVisibleCategories } from '@/lib/content';
import ProductBrowser from '@/components/ProductBrowser';

export const metadata = {
  title: 'All Products',
  description: 'Browse box profile, corrugated, aluzinc and tile-profile mabati, plus roofing nails, washers and screws from Ruiru Mabati Factory in Kenya.',
};

export default function ProductsPage() {
  const products = getPublicProducts();
  const categories = getVisibleCategories();

  return (
    <div className="container-x py-12">
      <h1 className="font-display text-3xl text-ink-950">All Products</h1>
      <p className="mt-2 max-w-2xl text-steel-500">
        Search or filter by category to find the mabati or roofing accessory you need. Prices are per metre.
      </p>
      <div className="mt-8">
        <ProductBrowser products={products} categories={categories} />
      </div>
    </div>
  );
}
