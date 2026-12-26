import { Link } from 'react-router-dom';
import { Shelf } from '../components/Shelf';
import { EmptyState, PageTitle } from '../components/ui';
import { useShop } from '../context/ShopContext';
import { getProduct } from '../data/catalog';

export function WishlistPage() {
  const { wishlist } = useShop();
  const saved = wishlist.flatMap((id) => getProduct(id) ?? []);
  return (
    <div className="wrap page">
      <PageTitle>Wishlist</PageTitle>
      <h1>Wishlist</h1>
      {saved.length ? (
        <Shelf products={saved} />
      ) : (
        <EmptyState title="Nothing saved yet" action={<Link to="/shop" className="button">Shop all products</Link>}>
          Press the heart on any product to keep it here.
        </EmptyState>
      )}
    </div>
  );
}
