import { useState } from 'react';
import { NavLink, useParams, useSearchParams } from 'react-router-dom';
import { Shelf } from '../components/Shelf';
import { EmptyState, PageTitle } from '../components/ui';
import { COLORS, categories, getCategory, products } from '../data/catalog';
import { formatPrice, plural } from '../lib/format';
import type { ColorName, Product } from '../types';
import { NotFoundPage } from './NotFoundPage';

const PRICE_CAPS = [1000, 2000, 4000];

const sorters: Record<string, { label: string; compare: (a: Product, b: Product) => number }> = {
  featured: { label: 'Featured', compare: (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false) },
  new: { label: 'New first', compare: (a, b) => Number(b.isNew ?? false) - Number(a.isNew ?? false) },
  'price-asc': { label: 'Price, low to high', compare: (a, b) => a.price - b.price },
  'price-desc': { label: 'Price, high to low', compare: (a, b) => b.price - a.price },
  name: { label: 'Name, A to Z', compare: (a, b) => a.name.localeCompare(b.name) },
};

function matchesSearch(product: Product, query: string) {
  const text = [product.name, product.summary, getCategory(product.category)?.name, ...product.colors, ...product.details.map((d) => d.value)]
    .join(' ')
    .toLowerCase();
  // Every word must appear. A trailing "s" is ignored so "lamps" finds "lamp".
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => text.includes(word.length > 3 ? word.replace(/s$/, '') : word));
}

/** Serves /shop and /category/:slug. Filters live in the URL, so they can be shared. */
export function ListingPage() {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const category = getCategory(slug);
  if (slug && !category) return <NotFoundPage />;

  const query = params.get('q')?.trim() ?? '';
  const colors = params.getAll('color');
  const max = Number(params.get('max')) || null;
  const onSale = params.has('sale');
  const onlyNew = params.has('new');
  const inStock = params.has('stock');
  const sort = sorters[params.get('sort') ?? ''] ? params.get('sort')! : 'featured';

  const update = (change: (p: URLSearchParams) => void) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        change(next);
        return next;
      },
      { replace: true, preventScrollReset: true, flushSync: true },
    );

  const toggleFlag = (name: string, on: boolean) => update((p) => (on ? p.set(name, '1') : p.delete(name)));
  const toggleColor = (color: ColorName) =>
    update((p) => {
      p.delete('color');
      const next = colors.includes(color) ? colors.filter((c) => c !== color) : [...colors, color];
      next.forEach((c) => p.append('color', c));
    });

  const results = products
    .filter(
      (p) =>
        (!category || p.category === category.slug) &&
        (!query || matchesSearch(p, query)) &&
        (!colors.length || p.colors.some((c) => colors.includes(c))) &&
        (!max || p.price <= max) &&
        (!onSale || p.compareAtPrice) &&
        (!onlyNew || p.isNew) &&
        (!inStock || p.stock > 0),
    )
    .sort(sorters[sort]!.compare);

  const activeCount = colors.length + [max, onSale, onlyNew, inStock].filter(Boolean).length;
  const clearFilters = () => update((p) => ['color', 'max', 'sale', 'new', 'stock'].forEach((k) => p.delete(k)));

  const title = query
    ? `Results for “${query}”`
    : (category?.name ?? (onSale ? 'Sale' : onlyNew ? 'New in' : 'All products'));

  return (
    <div className="wrap page">
      <PageTitle>{title}</PageTitle>
      <h1>{title}</h1>
      {category && !query && <p className="lede">{category.description}</p>}

      <div className="listing">
        <button type="button" className="button button-outline filter-toggle" aria-expanded={filtersOpen} aria-controls="filters" onClick={() => setFiltersOpen(!filtersOpen)}>
          {filtersOpen ? 'Hide filters' : `Show filters${activeCount ? ` (${activeCount} on)` : ''}`}
        </button>

        <aside id="filters" className={`filters ${filtersOpen ? 'is-open' : ''}`} aria-label="Filters">
          <nav aria-label="Categories">
            <h2>Category</h2>
            <ul>
              <li><NavLink to="/shop" end>All products</NavLink></li>
              {categories.map((c) => (
                <li key={c.slug}><NavLink to={`/category/${c.slug}`}>{c.name}</NavLink></li>
              ))}
            </ul>
          </nav>

          <fieldset>
            <legend>Price</legend>
            <label className="choice">
              <input type="radio" name="max" checked={!max} onChange={() => update((p) => p.delete('max'))} />
              Any price
            </label>
            {PRICE_CAPS.map((cap) => (
              <label className="choice" key={cap}>
                <input type="radio" name="max" checked={max === cap} onChange={() => update((p) => p.set('max', String(cap)))} />
                Up to {formatPrice(cap)}
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend>Colour</legend>
            {(Object.keys(COLORS) as ColorName[]).map((c) => (
              <label className="choice" key={c}>
                <input type="checkbox" checked={colors.includes(c)} onChange={() => toggleColor(c)} />
                <span className="dot" style={{ background: COLORS[c] }} />
                {c}
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend>Show only</legend>
            <label className="choice">
              <input type="checkbox" checked={inStock} onChange={(e) => toggleFlag('stock', e.target.checked)} />
              In stock
            </label>
            <label className="choice">
              <input type="checkbox" checked={onSale} onChange={(e) => toggleFlag('sale', e.target.checked)} />
              On sale
            </label>
            <label className="choice">
              <input type="checkbox" checked={onlyNew} onChange={(e) => toggleFlag('new', e.target.checked)} />
              New
            </label>
          </fieldset>
        </aside>

        <div>
          <div className="toolbar">
            <p role="status">{plural(results.length, 'product')}</p>
            {activeCount > 0 && (
              <button type="button" className="link-button" onClick={clearFilters}>
                Clear filters
              </button>
            )}
            <label className="sort">
              Sort by
              <select value={sort} onChange={(e) => update((p) => p.set('sort', e.target.value))}>
                {Object.entries(sorters).map(([key, s]) => (
                  <option key={key} value={key}>{s.label}</option>
                ))}
              </select>
            </label>
          </div>

          {results.length ? (
            <Shelf products={results} preferColors={colors} />
          ) : (
            <EmptyState
              title="Nothing on this shelf"
              action={activeCount > 0 && <button type="button" className="button" onClick={clearFilters}>Clear filters</button>}
            >
              {activeCount > 0 ? 'No products match all of these filters.' : 'Try a shorter search, such as “lamp” or “cotton”.'}
            </EmptyState>
          )}
        </div>
      </div>
    </div>
  );
}
