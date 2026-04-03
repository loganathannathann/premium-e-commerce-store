import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { NavigateFn } from "../App";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

interface CartPageProps {
  navigate: NavigateFn;
}

function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function CartPage({ navigate }: CartPageProps) {
  const { items, removeFromCart, updateQty, cartTotal } = useCart();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div
        className="py-10"
        style={{ backgroundColor: "oklch(0.14 0 0)" }}
        data-ocid="cart.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p
            className="text-xs font-heading tracking-[0.3em] uppercase mb-1"
            style={{ color: "oklch(0.737 0.148 82.5)" }}
          >
            Your Selection
          </p>
          <h1
            className="font-heading font-bold text-3xl tracking-wide uppercase"
            style={{ color: "oklch(0.95 0.012 78)" }}
          >
            Shopping Cart
          </h1>
        </div>
      </div>

      <div className="flex-1 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-24"
              data-ocid="cart.empty_state"
            >
              <ShoppingBag
                className="w-16 h-16 mx-auto mb-6"
                style={{ color: "oklch(0.737 0.148 82.5)" }}
              />
              <h2
                className="font-heading font-bold text-xl uppercase tracking-wide mb-3"
                style={{ color: "oklch(0.14 0 0)" }}
              >
                Your Cart is Empty
              </h2>
              <p className="text-gray-500 mb-8">
                Discover our premium collections and add something you love.
              </p>
              <button
                type="button"
                onClick={() => navigate({ name: "products" })}
                className="btn-gold px-8 py-3.5 rounded-md text-sm font-heading font-semibold tracking-widest uppercase"
                data-ocid="cart.primary_button"
              >
                Start Shopping
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Items */}
              <div className="lg:col-span-2 space-y-4">
                <AnimatePresence mode="popLayout">
                  {items.map((item, idx) => (
                    <motion.div
                      key={item.product.id.toString()}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -40, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex gap-4 p-4 rounded-xl"
                      style={{
                        backgroundColor: "oklch(0.968 0.018 80)",
                        border: "1px solid oklch(0.79 0.1 82)",
                      }}
                      data-ocid={`cart.item.${idx + 1}`}
                    >
                      {/* Image */}
                      <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={
                            item.product.imageUrl ||
                            "/assets/generated/product-watch.dim_600x600.jpg"
                          }
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src =
                              "/assets/generated/product-watch.dim_600x600.jpg";
                          }}
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h3
                          className="font-heading font-semibold text-sm truncate"
                          style={{ color: "oklch(0.14 0 0)" }}
                        >
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-gray-500 mb-3">
                          {item.product.category}
                        </p>

                        <div className="flex items-center justify-between">
                          {/* Qty */}
                          <div className="flex items-center border border-gray-200 rounded-md overflow-hidden">
                            <button
                              type="button"
                              onClick={() =>
                                updateQty(item.product.id, item.quantity - 1)
                              }
                              className="px-2 py-1.5 hover:bg-gray-100 transition-colors"
                              aria-label="Decrease"
                              data-ocid={`cart.button.${idx + 1}`}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 py-1.5 text-xs font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQty(item.product.id, item.quantity + 1)
                              }
                              className="px-2 py-1.5 hover:bg-gray-100 transition-colors"
                              aria-label="Increase"
                              data-ocid={`cart.button.${idx + 1}`}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Price */}
                          <span
                            className="font-heading font-bold text-sm"
                            style={{ color: "oklch(0.14 0 0)" }}
                          >
                            {formatPrice(
                              Number(item.product.price) * item.quantity,
                            )}
                          </span>
                        </div>
                      </div>

                      {/* Remove */}
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        className="flex-shrink-0 p-2 text-gray-400 hover:text-red-500 transition-colors"
                        aria-label="Remove item"
                        data-ocid={`cart.delete_button.${idx + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => navigate({ name: "products" })}
                  className="text-sm text-gold hover:underline transition-colors"
                  data-ocid="cart.link"
                >
                  ← Continue Shopping
                </button>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div
                  className="rounded-xl p-6 sticky top-24"
                  style={{
                    backgroundColor: "oklch(0.14 0 0)",
                  }}
                  data-ocid="cart.card"
                >
                  <h2
                    className="font-heading font-bold text-sm tracking-widest uppercase mb-6"
                    style={{ color: "oklch(0.737 0.148 82.5)" }}
                  >
                    Order Summary
                  </h2>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span style={{ color: "oklch(0.73 0.015 72)" }}>
                        Subtotal
                      </span>
                      <span style={{ color: "oklch(0.95 0.012 78)" }}>
                        {formatPrice(cartTotal)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span style={{ color: "oklch(0.73 0.015 72)" }}>
                        Shipping
                      </span>
                      <span style={{ color: "oklch(0.737 0.148 82.5)" }}>
                        Free
                      </span>
                    </div>
                    <div
                      className="border-t pt-3"
                      style={{ borderColor: "oklch(0.25 0 0)" }}
                    >
                      <div className="flex justify-between">
                        <span
                          className="font-heading font-bold text-sm tracking-wide"
                          style={{ color: "oklch(0.95 0.012 78)" }}
                        >
                          Total
                        </span>
                        <span
                          className="font-heading font-bold text-lg"
                          style={{ color: "oklch(0.737 0.148 82.5)" }}
                        >
                          {formatPrice(cartTotal)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate({ name: "checkout" })}
                    className="w-full py-4 rounded-md font-heading font-bold text-sm tracking-widest uppercase transition-all duration-200 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: "oklch(0.737 0.148 82.5)",
                      color: "oklch(0.14 0 0)",
                    }}
                    data-ocid="cart.primary_button"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer navigate={navigate} />
    </div>
  );
}
