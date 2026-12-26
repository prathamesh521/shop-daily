import { Link } from 'react-router-dom';
import { EmptyState, PageTitle } from '../components/ui';

export function NotFoundPage() {
  return (
    <div className="wrap page">
      <PageTitle>Page not found</PageTitle>
      <h1>Page not found</h1>
      <EmptyState title="This shelf doesn’t exist" action={<Link to="/shop" className="button">Shop all products</Link>}>
        The link may be old or mistyped. Search above, or start from all products.
      </EmptyState>
    </div>
  );
}
