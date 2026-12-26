import { Outlet, RouterProvider, createBrowserRouter } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AuthProvider } from './context/AuthContext';
import { ShopProvider } from './context/ShopContext';
import { ToastProvider } from './context/ToastContext';
import { AccountLayout, AccountOverviewPage, AddressesPage, OrdersPage, SettingsPage } from './pages/AccountPages';
import { ForgotPasswordPage, RequireAuth, SignInPage, SignUpPage } from './pages/AuthPages';
import { CartPage } from './pages/CartPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { HomePage } from './pages/HomePage';
import { AboutPage, ContactPage, HelpPage, PrivacyPage, TermsPage } from './pages/InfoPages';
import { ListingPage } from './pages/ListingPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AccountOrderPage, OrderConfirmationPage } from './pages/OrderPage';
import { ProductPage } from './pages/ProductPage';
import { WishlistPage } from './pages/WishlistPage';

function Providers() {
  return (
    <AuthProvider>
      <ShopProvider>
        <ToastProvider>
          <Outlet />
        </ToastProvider>
      </ShopProvider>
    </AuthProvider>
  );
}

const router = createBrowserRouter([
  {
    element: <Providers />,
    children: [
      {
        element: <Layout />,
        children: [
          { path: '/', element: <HomePage /> },
          { path: '/shop', element: <ListingPage /> },
          { path: '/categories', element: <CategoriesPage /> },
          { path: '/category/:slug', element: <ListingPage /> },
          { path: '/product/:slug', element: <ProductPage /> },
          { path: '/wishlist', element: <WishlistPage /> },
          { path: '/cart', element: <CartPage /> },
          { path: '/checkout', element: <CheckoutPage /> },
          { path: '/order/:orderId', element: <OrderConfirmationPage /> },
          { path: '/sign-in', element: <SignInPage /> },
          { path: '/sign-up', element: <SignUpPage /> },
          { path: '/forgot-password', element: <ForgotPasswordPage /> },
          {
            element: <RequireAuth />,
            children: [
              {
                path: '/account',
                element: <AccountLayout />,
                children: [
                  { index: true, element: <AccountOverviewPage /> },
                  { path: 'orders', element: <OrdersPage /> },
                  { path: 'orders/:orderId', element: <AccountOrderPage /> },
                  { path: 'addresses', element: <AddressesPage /> },
                  { path: 'settings', element: <SettingsPage /> },
                ],
              },
            ],
          },
          { path: '/about', element: <AboutPage /> },
          { path: '/help', element: <HelpPage /> },
          { path: '/contact', element: <ContactPage /> },
          { path: '/privacy', element: <PrivacyPage /> },
          { path: '/terms', element: <TermsPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);

export function App() {
  return <RouterProvider router={router} />;
}
