import { Link } from 'react-router-dom';
import { ProductArt } from '../components/ProductArt';
import { Shelf } from '../components/Shelf';
import { PageTitle } from '../components/ui';
import { COLORS, categories, getProduct, products } from '../data/catalog';
import type { ColorName } from '../types';

/** What stands in the cupboard at the top of the page, shelf by shelf. */
const cupboard: { id: string; color: ColorName }[][] = [
  [
    { id: 'p05', color: 'Marigold' },
    { id: 'p10', color: 'Rani pink' },
    { id: 'p12', color: 'Sky' },
  ],
  [
    { id: 'p07', color: 'Rani pink' },
    { id: 'p27', color: 'Brick' },
    { id: 'p26', color: 'Indigo' },
  ],
];

export function HomePage() {
  const newIn = products.filter((p) => p.isNew).slice(0, 4);
  const favourites = products.filter((p) => p.featured && !p.isNew).slice(0, 8);
  const tiffin = getProduct('p07')!;

  return (
    <>
      <PageTitle />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>Open the cupboard. Use everything in it.</h1>
            <p>Lamps, kettles, stools and cotton for homes where nothing is kept for best.</p>
            <div className="button-row">
              <Link to="/shop" className="button button-light">
                Shop all products
              </Link>
              <Link to="/categories" className="button button-outline-light">
                Browse categories
              </Link>
            </div>
          </div>
          <div className="almirah">
            <span className="almirah-door almirah-door-left" aria-hidden="true" />
            <div className="almirah-inside">
              {cupboard.map((row, i) => (
                <ul className="almirah-shelf" key={i}>
                  {row.map(({ id, color }) => {
                    const product = getProduct(id)!;
                    return (
                      <li key={id}>
                        <Link to={`/product/${product.slug}?color=${encodeURIComponent(color)}`} aria-label={product.name} title={product.name}>
                          <ProductArt art={product.art} color={COLORS[color]} />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ))}
            </div>
            <span className="almirah-door almirah-door-right" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2>Shop by category</h2>
          <Link to="/categories">See all categories</Link>
        </div>
        <ul className="category-shelf">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link to={`/category/${c.slug}`}>
                <span className="category-picture">
                  <ProductArt art={c.art} color={COLORS[c.color]} />
                </span>
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2>New in</h2>
          <Link to="/shop?new=1">See everything new</Link>
        </div>
        <Shelf products={newIn} />
      </section>

      <section className="feature">
        <div className="wrap feature-grid">
          <ul className="feature-colors">
            {tiffin.colors.map((c) => (
              <li key={c}>
                <Link to={`/product/${tiffin.slug}?color=${encodeURIComponent(c)}`} aria-label={`${tiffin.name} in ${c}`}>
                  <ProductArt art={tiffin.art} color={COLORS[c]} />
                </Link>
              </li>
            ))}
          </ul>
          <div className="feature-copy">
            <h2>Lunch, stacked three high</h2>
            <p>{tiffin.description}</p>
            <Link to={`/product/${tiffin.slug}`} className="button">
              Choose a colour
            </Link>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2>Good places to start</h2>
          <Link to="/shop">Shop all products</Link>
        </div>
        <Shelf products={favourites} />
      </section>
    </>
  );
}
