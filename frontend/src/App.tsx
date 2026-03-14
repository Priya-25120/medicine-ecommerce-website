import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { DefaultProviders } from "./components/providers/default.tsx";
import AppLayout from "./components/layout/AppLayout.tsx";
import HomePage from "./pages/home/Index.tsx";
import ShopPage from "./pages/shop/Index.tsx";
import CartPage from "./pages/cart/page.tsx";
import AdminPage from "./pages/admin/page.tsx";
import OrdersPage from "./pages/orders/page.tsx";
import AboutPage from "./pages/about/page.tsx";
import ContactPage from "./pages/contact/page.tsx";
import CategoriesPage from "./pages/categories/page.tsx";
import AccountPage from "./pages/account/page.tsx";
import FAQPage from "./pages/faq/page.tsx";
import PrivacyPolicyPage from "./pages/privacy-policy/page.tsx";
import ReturnPolicyPage from "./pages/return-policy/page.tsx";
import DrugInteractionsPage from "./pages/drug-interactions/page.tsx";
import DosageGuidePage from "./pages/dosage-guide/page.tsx";
import PrescriptionUploadPage from "./pages/prescription-upload/page.tsx";
import HealthBlogPage from "./pages/health-blog/page.tsx";
import HealthBlogArticlePage from "./pages/health-blog/article.tsx";
import FindDoctorPage from "./pages/find-doctor/page.tsx";
import CheckoutPage from "./pages/checkout/page.tsx";
import ProductPage from "./pages/product/page.tsx";
import NotFound from "./pages/NotFound.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/shop", element: <ShopPage /> },
      { path: "/cart", element: <CartPage /> },
      { path: "/admin", element: <AdminPage /> },
      { path: "/orders", element: <OrdersPage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/contact", element: <ContactPage /> },
      { path: "/categories", element: <CategoriesPage /> },
      { path: "/account", element: <AccountPage /> },
      { path: "/faq", element: <FAQPage /> },
      { path: "/privacy-policy", element: <PrivacyPolicyPage /> },
      { path: "/return-policy", element: <ReturnPolicyPage /> },
      { path: "/drug-interactions", element: <DrugInteractionsPage /> },
      { path: "/dosage-guide", element: <DosageGuidePage /> },
      { path: "/prescription-upload", element: <PrescriptionUploadPage /> },
      { path: "/health-blog", element: <HealthBlogPage /> },
      { path: "/health-blog/:slug", element: <HealthBlogArticlePage /> },
      { path: "/find-doctor", element: <FindDoctorPage /> },
      { path: "/checkout", element: <CheckoutPage /> },
      { path: "/product/:slug", element: <ProductPage /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  return (
    <DefaultProviders>
      <RouterProvider router={router} />
    </DefaultProviders>
  );
}

export default App;