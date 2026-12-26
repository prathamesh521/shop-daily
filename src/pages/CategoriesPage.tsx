import { Link } from 'react-router-dom';
import { ProductArt } from '../components/ProductArt';
import { PageTitle } from '../components/ui';
import { COLORS, categories, products } from '../data/catalog';
import { plural } from '../lib/format';

export function CategoriesPage() {
  return (
    <div className="wrap page">
      <PageTitle>Categories</PageTitle>
      <h1>Categories</h1>
      <ul className="category-list">
        {categories.map((c) => {
          const items = products.filter((p) => p.category === c.slug);
          return (
            <li key={c.slug}>
              <Link to={`/category/${c.slug}`}>
                <div>
                  <h2>{c.name}</h2>
                  <p>{c.description}</p>
                  <p className="muted">{plural(items.length, 'product')}</p>
                </div>
                <div className="category-row" aria-hidden="true">
                  {items.map((p) => (
                    <ProductArt key={p.id} art={p.art} color={COLORS[p.colors[0]!]} />
                  ))}
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
