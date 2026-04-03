import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import { Toaster } from "./components/ui/sonner";
import { CartProvider } from "./context/CartContext";
import AdminDashboard from "./pages/AdminDashboard";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import OrdersPage from "./pages/OrdersPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ProductsPage from "./pages/ProductsPage";

export type Route =
  | { name: "home" }
  | { name: "products"; category?: string }
  | { name: "product"; id: bigint }
  | { name: "cart" }
  | { name: "checkout" }
  | { name: "orders" }
  | { name: "login" }
  | { name: "admin" };

export type NavigateFn = (route: Route) => void;

function App() {
  const [route, setRoute] = useState<Route>({ name: "home" });

  const navigate: NavigateFn = (r) => {
    setRoute(r);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Basic hash-based routing
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "admin") setRoute({ name: "admin" });
  }, []);

  const renderPage = () => {
    switch (route.name) {
      case "home":
        return <HomePage navigate={navigate} />;
      case "products":
        return <ProductsPage navigate={navigate} category={route.category} />;
      case "product":
        return <ProductDetailPage navigate={navigate} productId={route.id} />;
      case "cart":
        return <CartPage navigate={navigate} />;
      case "checkout":
        return <CheckoutPage navigate={navigate} />;
      case "orders":
        return <OrdersPage navigate={navigate} />;
      case "login":
        return <LoginPage navigate={navigate} />;
      case "admin":
        return <AdminDashboard navigate={navigate} />;
      default:
        return <HomePage navigate={navigate} />;
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-white font-body">
        <Navbar navigate={navigate} currentRoute={route} />
        <main>{renderPage()}</main>
        <Toaster richColors />
      </div>
    </CartProvider>
  );
}

export default App;
