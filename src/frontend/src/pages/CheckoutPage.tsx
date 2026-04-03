import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { NavigateFn } from "../App";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { usePlaceOrder } from "../hooks/useQueries";

interface CheckoutPageProps {
  navigate: NavigateFn;
}

function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
}

export default function CheckoutPage({ navigate }: CheckoutPageProps) {
  const { items, cartTotal, clearCart } = useCart();
  const { identity } = useInternetIdentity();
  const placeOrderMutation = usePlaceOrder();
  const [orderId, setOrderId] = useState<bigint | null>(null);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    country: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});

  if (!identity) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <p className="text-gray-500 text-lg mb-4">
          Please sign in to checkout.
        </p>
        <button
          type="button"
          onClick={() => navigate({ name: "login" })}
          className="btn-gold px-8 py-3 rounded-md text-sm font-heading font-semibold tracking-widest uppercase"
          data-ocid="checkout.primary_button"
        >
          Sign In
        </button>
      </div>
    );
  }

  if (items.length === 0 && !orderId) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <p className="text-gray-500 text-lg mb-4">Your cart is empty.</p>
        <button
          type="button"
          onClick={() => navigate({ name: "products" })}
          className="btn-gold px-8 py-3 rounded-md text-sm font-heading font-semibold tracking-widest uppercase"
          data-ocid="checkout.primary_button"
        >
          Shop Now
        </button>
      </div>
    );
  }

  const validate = (): boolean => {
    const errs: Partial<FormData> = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    if (!formData.phone.trim()) errs.phone = "Phone is required";
    if (!formData.address.trim()) errs.address = "Address is required";
    if (!formData.city.trim()) errs.city = "City is required";
    if (!formData.country.trim()) errs.country = "Country is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const orderItems = items.map((i) => ({
        productId: i.product.id,
        quantity: BigInt(i.quantity),
        priceAtPurchase: i.product.price,
      }));

      const id = await placeOrderMutation.mutateAsync({
        items: orderItems,
        shipping: formData,
      });

      setOrderId(id);
      clearCart();
      toast.success("Order placed successfully!");
    } catch {
      toast.error("Failed to place order. Please try again.");
    }
  };

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  if (orderId) {
    return (
      <div className="flex flex-col min-h-screen">
        <div className="flex-1 flex items-center justify-center px-4 py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-md"
            data-ocid="checkout.success_state"
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ backgroundColor: "oklch(0.737 0.148 82.5 / 0.15)" }}
            >
              <CheckCircle2
                className="w-10 h-10"
                style={{ color: "oklch(0.737 0.148 82.5)" }}
              />
            </div>
            <h1
              className="font-heading font-bold text-2xl md:text-3xl tracking-wide uppercase mb-3"
              style={{ color: "oklch(0.14 0 0)" }}
            >
              Order Confirmed!
            </h1>
            <p className="text-gray-500 mb-2">
              Thank you for your purchase. Your order has been placed.
            </p>
            <p className="text-sm font-medium mb-8">
              Order ID:{" "}
              <span style={{ color: "oklch(0.737 0.148 82.5)" }}>
                #{orderId.toString()}
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={() => navigate({ name: "orders" })}
                className="btn-gold px-6 py-3 rounded-md text-sm font-heading font-semibold tracking-wide uppercase"
                data-ocid="checkout.primary_button"
              >
                View My Orders
              </button>
              <button
                type="button"
                onClick={() => navigate({ name: "home" })}
                className="btn-gold-outline px-6 py-3 rounded-md text-sm font-heading font-semibold tracking-wide uppercase"
                data-ocid="checkout.secondary_button"
              >
                Continue Shopping
              </button>
            </div>
          </motion.div>
        </div>
        <Footer navigate={navigate} />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <div className="py-10" style={{ backgroundColor: "oklch(0.14 0 0)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p
            className="text-xs font-heading tracking-[0.3em] uppercase mb-1"
            style={{ color: "oklch(0.737 0.148 82.5)" }}
          >
            Almost There
          </p>
          <h1
            className="font-heading font-bold text-3xl tracking-wide uppercase"
            style={{ color: "oklch(0.95 0.012 78)" }}
          >
            Checkout
          </h1>
        </div>
      </div>

      <div className="flex-1 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-3 gap-10"
            data-ocid="checkout.modal"
          >
            {/* Shipping Form */}
            <div className="lg:col-span-2 space-y-6">
              <h2
                className="font-heading font-bold text-sm tracking-widest uppercase"
                style={{ color: "oklch(0.14 0 0)" }}
              >
                Shipping Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label
                    htmlFor="name"
                    className="text-xs font-medium uppercase tracking-wide"
                  >
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Jane Smith"
                    className="mt-1.5"
                    data-ocid="checkout.input"
                  />
                  {errors.name && (
                    <p
                      className="text-red-500 text-xs mt-1"
                      data-ocid="checkout.error_state"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <Label
                    htmlFor="email"
                    className="text-xs font-medium uppercase tracking-wide"
                  >
                    Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="jane@email.com"
                    className="mt-1.5"
                    data-ocid="checkout.input"
                  />
                  {errors.email && (
                    <p
                      className="text-red-500 text-xs mt-1"
                      data-ocid="checkout.error_state"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <Label
                    htmlFor="phone"
                    className="text-xs font-medium uppercase tracking-wide"
                  >
                    Phone *
                  </Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+1 555 000 0000"
                    className="mt-1.5"
                    data-ocid="checkout.input"
                  />
                  {errors.phone && (
                    <p
                      className="text-red-500 text-xs mt-1"
                      data-ocid="checkout.error_state"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <Label
                    htmlFor="country"
                    className="text-xs font-medium uppercase tracking-wide"
                  >
                    Country *
                  </Label>
                  <Input
                    id="country"
                    value={formData.country}
                    onChange={(e) => updateField("country", e.target.value)}
                    placeholder="United States"
                    className="mt-1.5"
                    data-ocid="checkout.input"
                  />
                  {errors.country && (
                    <p
                      className="text-red-500 text-xs mt-1"
                      data-ocid="checkout.error_state"
                    >
                      {errors.country}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <Label
                    htmlFor="address"
                    className="text-xs font-medium uppercase tracking-wide"
                  >
                    Address *
                  </Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => updateField("address", e.target.value)}
                    placeholder="123 Main Street, Apt 4B"
                    className="mt-1.5"
                    data-ocid="checkout.input"
                  />
                  {errors.address && (
                    <p
                      className="text-red-500 text-xs mt-1"
                      data-ocid="checkout.error_state"
                    >
                      {errors.address}
                    </p>
                  )}
                </div>

                <div>
                  <Label
                    htmlFor="city"
                    className="text-xs font-medium uppercase tracking-wide"
                  >
                    City *
                  </Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => updateField("city", e.target.value)}
                    placeholder="New York"
                    className="mt-1.5"
                    data-ocid="checkout.input"
                  />
                  {errors.city && (
                    <p
                      className="text-red-500 text-xs mt-1"
                      data-ocid="checkout.error_state"
                    >
                      {errors.city}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div
                className="rounded-xl p-6 sticky top-24"
                style={{ backgroundColor: "oklch(0.14 0 0)" }}
              >
                <h2
                  className="font-heading font-bold text-sm tracking-widest uppercase mb-6"
                  style={{ color: "oklch(0.737 0.148 82.5)" }}
                >
                  Your Order
                </h2>

                <div className="space-y-3 mb-6">
                  {items.map((item) => (
                    <div
                      key={item.product.id.toString()}
                      className="flex justify-between text-xs"
                    >
                      <span style={{ color: "oklch(0.73 0.015 72)" }}>
                        {item.product.name} &times;{item.quantity}
                      </span>
                      <span style={{ color: "oklch(0.95 0.012 78)" }}>
                        {formatPrice(
                          Number(item.product.price) * item.quantity,
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  className="border-t pt-4 mb-6"
                  style={{ borderColor: "oklch(0.25 0 0)" }}
                >
                  <div className="flex justify-between">
                    <span
                      className="font-heading font-bold text-sm"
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
                  <p
                    className="text-xs mt-1"
                    style={{ color: "oklch(0.73 0.015 72)" }}
                  >
                    Free shipping included
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={placeOrderMutation.isPending}
                  className="w-full py-4 rounded-md font-heading font-bold text-sm tracking-widest uppercase transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-60"
                  style={{
                    backgroundColor: "oklch(0.737 0.148 82.5)",
                    color: "oklch(0.14 0 0)",
                  }}
                  data-ocid="checkout.submit_button"
                >
                  {placeOrderMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Placing Order...
                    </>
                  ) : (
                    "Place Order"
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <Footer navigate={navigate} />
    </div>
  );
}
