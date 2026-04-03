import { LogOut, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { NavigateFn, Route } from "../App";
import { useCart } from "../context/CartContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface NavbarProps {
  navigate: NavigateFn;
  currentRoute: Route;
}

const navLinks = [
  { label: "Home", route: { name: "home" } as Route },
  { label: "Shop", route: { name: "products" } as Route },
  { label: "Gifts", route: { name: "products", category: "Gifts" } as Route },
  {
    label: "Fashion",
    route: { name: "products", category: "Fashion" } as Route,
  },
  {
    label: "Electronics",
    route: { name: "products", category: "Electronics" } as Route,
  },
];

export default function Navbar({ navigate, currentRoute }: NavbarProps) {
  const { cartCount, lastAdded } = useCart();
  const { identity, clear } = useInternetIdentity();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (lastAdded !== null) {
      setCartBounce(true);
      const t = setTimeout(() => setCartBounce(false), 700);
      return () => clearTimeout(t);
    }
  }, [lastAdded]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({ name: "products" });
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const isActive = (route: Route) => {
    if (route.name !== currentRoute.name) return false;
    if (route.name === "products" && currentRoute.name === "products") {
      return route.category === currentRoute.category;
    }
    return true;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "shadow-lg" : ""
        }`}
        style={{ backgroundColor: "oklch(0.14 0 0)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <button
              type="button"
              onClick={() => navigate({ name: "home" })}
              className="font-heading font-bold text-2xl tracking-[0.2em] text-gold"
              data-ocid="nav.link"
            >
              LUXE
            </button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.label}
                  onClick={() => navigate(link.route)}
                  className={`nav-link text-sm font-medium tracking-wide transition-colors duration-200 ${
                    isActive(link.route)
                      ? "text-gold"
                      : "text-luxe-muted hover:text-luxe-offwhite"
                  }`}
                  data-ocid="nav.link"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-luxe-muted hover:text-gold transition-colors duration-200"
                aria-label="Search"
                data-ocid="nav.search_input"
              >
                <Search className="w-5 h-5" />
              </button>

              {identity ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigate({ name: "orders" })}
                    className="p-2 text-luxe-muted hover:text-gold transition-colors duration-200"
                    aria-label="My Account"
                    data-ocid="nav.link"
                  >
                    <User className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => clear()}
                    className="p-2 text-luxe-muted hover:text-gold transition-colors duration-200"
                    aria-label="Logout"
                    data-ocid="nav.link"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate({ name: "login" })}
                  className="p-2 text-luxe-muted hover:text-gold transition-colors duration-200"
                  aria-label="Login"
                  data-ocid="nav.link"
                >
                  <User className="w-5 h-5" />
                </button>
              )}

              <button
                type="button"
                onClick={() => navigate({ name: "cart" })}
                className="relative p-2 text-luxe-muted hover:text-gold transition-colors duration-200"
                aria-label={`Cart (${cartCount} items)`}
                data-ocid="nav.link"
              >
                <ShoppingCart
                  className={`w-5 h-5 ${
                    cartBounce ? "animate-cart-bounce" : ""
                  }`}
                />
                {cartCount > 0 && (
                  <span
                    className="absolute -top-0.5 -right-0.5 bg-gold text-luxe-dark text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                    style={{
                      backgroundColor: "oklch(0.737 0.148 82.5)",
                      color: "oklch(0.14 0 0)",
                    }}
                  >
                    {cartCount > 9 ? "9+" : cartCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                className="md:hidden p-2 text-luxe-muted hover:text-gold transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menu"
                data-ocid="nav.toggle"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <form onSubmit={handleSearch} className="py-3 flex gap-2">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="flex-1 bg-white/10 text-luxe-offwhite placeholder-luxe-muted border border-white/20 rounded-md px-4 py-2 text-sm focus:outline-none focus:border-gold"
                    data-ocid="nav.search_input"
                  />
                  <button
                    type="submit"
                    className="btn-gold px-4 py-2 rounded-md text-sm"
                    data-ocid="nav.button"
                  >
                    Search
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden md:hidden border-t"
              style={{ borderColor: "oklch(0.25 0 0)" }}
            >
              <nav className="flex flex-col p-4 gap-1">
                {navLinks.map((link) => (
                  <button
                    type="button"
                    key={link.label}
                    onClick={() => {
                      navigate(link.route);
                      setMobileOpen(false);
                    }}
                    className={`text-left px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                      isActive(link.route)
                        ? "text-gold bg-white/5"
                        : "text-luxe-muted hover:text-gold hover:bg-white/5"
                    }`}
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </button>
                ))}
                <div
                  className="mt-2 pt-2 border-t"
                  style={{ borderColor: "oklch(0.25 0 0)" }}
                >
                  {identity ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          navigate({ name: "orders" });
                          setMobileOpen(false);
                        }}
                        className="w-full text-left px-4 py-3 rounded-md text-sm font-medium text-luxe-muted hover:text-gold hover:bg-white/5"
                        data-ocid="nav.link"
                      >
                        My Orders
                      </button>
                      <button
                        type="button"
                        onClick={() => clear()}
                        className="w-full text-left px-4 py-3 rounded-md text-sm font-medium text-luxe-muted hover:text-gold hover:bg-white/5"
                        data-ocid="nav.link"
                      >
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        navigate({ name: "login" });
                        setMobileOpen(false);
                      }}
                      className="w-full text-left px-4 py-3 rounded-md text-sm font-medium text-gold"
                      data-ocid="nav.link"
                    >
                      Sign In
                    </button>
                  )}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      {/* Spacer */}
      <div className="h-16" />
    </>
  );
}
