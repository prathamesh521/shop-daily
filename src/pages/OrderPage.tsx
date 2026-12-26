import { Link, useNavigate, useParams } from 'react-router-dom';
import { AddressText } from '../components/AddressFields';
import { Icon } from '../components/Icons';
import { OrderLines, TotalsList } from '../components/OrderSummary';
import { EmptyState, PageTitle } from '../components/ui';
import { STORE } from '../config';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { useToast } from '../context/ToastContext';
import { formatDate } from '../lib/format';
import type { Order } from '../types';

function OrderNotFound() {
  return (
    <EmptyState title="We can’t find that order" action={<Link to="/account/orders" className="button">See your orders</Link>}>
      Check the link, or sign in with the account you ordered from.
    </EmptyState>
  );
}

/** Shown straight after checkout, for guests and members. */
export function OrderConfirmationPage() {
  const { orderId } = useParams();
  const { user } = useAuth();
  const order = useShop().orders.find((o) => o.id === orderId && (!o.userId || o.userId === user?.id));

  return (
    <div className="wrap page">
      <PageTitle>Order</PageTitle>
      {order ? (
        <>
          <div className="confirmed">
            {order.status === 'confirmed' && <span className="confirmed-mark"><Icon name="check" /></span>}
            <h1>{order.status === 'cancelled' ? 'Order cancelled' : `Order placed, ${order.address.fullName.split(' ')[0]}`}</h1>
            <p className="lede">
              Your order number is <strong>{order.id}</strong>.
              {order.status === 'confirmed' && ` It should arrive by ${formatDate(order.estimatedDelivery)}.`}
            </p>
            <div className="button-row">
              <Link to="/shop" className="button">Keep shopping</Link>
              {user && <Link to={`/account/orders/${order.id}`} className="button button-outline">Manage order</Link>}
            </div>
          </div>
          <OrderDetails order={order} />
          {!user && (
            <p className="section">
              <Link to="/sign-up">Create an account</Link> to save your address and see your next orders in one place.
            </p>
          )}
        </>
      ) : (
        <OrderNotFound />
      )}
    </div>
  );
}

function OrderDetails({ order }: { order: Order }) {
  return (
    <div className="order-details">
      <section>
        <h2>Items</h2>
        <OrderLines lines={order.lines} />
        <TotalsList totals={order.totals} />
      </section>
      <section>
        <h2>Deliver to</h2>
        <AddressText address={order.address} />
        <h2>Delivery</h2>
        <p>{STORE.delivery[order.deliveryMethod].label}, by {formatDate(order.estimatedDelivery)}</p>
        <h2>Payment</h2>
        <p>{order.paymentLabel}</p>
        <h2>Email</h2>
        <p>{order.email}</p>
      </section>
    </div>
  );
}

/** One order inside the account area. */
export function AccountOrderPage() {
  const { orderId } = useParams();
  const { user } = useAuth();
  const { orders, cancelOrder, addToCart } = useShop();
  const toast = useToast();
  const navigate = useNavigate();
  const order = orders.find((o) => o.id === orderId && o.userId === user?.id);
  if (!order) return <OrderNotFound />;

  const handleBuyAgain = () => {
    const results = order.lines.map((l) => addToCart(l.productId, l.color, l.qty) === l.qty);
    toast(results.every(Boolean) ? 'Items added to cart' : 'Some items are low in stock, so not all were added');
    navigate('/cart');
  };

  return (
    <>
      <PageTitle>{`Order ${order.id}`}</PageTitle>
      <Link to="/account/orders">Back to orders</Link>
      <h1>Order {order.id}</h1>
      <p>
        Placed on {formatDate(order.placedAt)}.{' '}
        <span className={`status status-${order.status}`}>{order.status === 'confirmed' ? 'Confirmed' : 'Cancelled'}</span>
      </p>
      <div className="button-row">
        <button type="button" className="button" onClick={handleBuyAgain}>Buy again</button>
        {order.status === 'confirmed' && (
          <button
            type="button"
            className="button button-outline"
            onClick={() => {
              if (window.confirm('Cancel this order? You can’t undo this.')) {
                cancelOrder(order.id);
                toast('Order cancelled');
              }
            }}
          >
            Cancel order
          </button>
        )}
      </div>
      <OrderDetails order={order} />
    </>
  );
}
