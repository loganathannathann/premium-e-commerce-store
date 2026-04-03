import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Package, X } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import type { NavigateFn } from "../App";
import Footer from "../components/Footer";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useCancelOrder, useMyOrders } from "../hooks/useQueries";

const STATUS_STYLES: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Processing: "bg-blue-100 text-blue-800 border-blue-200",
  Shipped: "bg-purple-100 text-purple-800 border-purple-200",
  Delivered: "bg-green-100 text-green-800 border-green-200",
  Cancelled: "bg-red-100 text-red-800 border-red-200",
};

interface OrdersPageProps {
  navigate: NavigateFn;
}

function formatPrice(cents: bigint) {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

export default function OrdersPage({ navigate }: OrdersPageProps) {
  const { identity } = useInternetIdentity();
  const { data: orders, isLoading } = useMyOrders();
  const cancelMutation = useCancelOrder();

  if (!identity) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <p className="text-gray-500 mb-4">Sign in to view your orders.</p>
        <button
          type="button"
          onClick={() => navigate({ name: "login" })}
          className="btn-gold px-8 py-3 rounded-md text-sm font-heading font-semibold tracking-widest uppercase"
          data-ocid="orders.primary_button"
        >
          Sign In
        </button>
      </div>
    );
  }

  const handleCancel = async (orderId: bigint) => {
    try {
      await cancelMutation.mutateAsync(orderId);
      toast.success("Order cancelled.");
    } catch {
      toast.error("Failed to cancel order.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div
        className="py-10"
        style={{ backgroundColor: "oklch(0.14 0 0)" }}
        data-ocid="orders.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p
            className="text-xs font-heading tracking-[0.3em] uppercase mb-1"
            style={{ color: "oklch(0.737 0.148 82.5)" }}
          >
            Your History
          </p>
          <h1
            className="font-heading font-bold text-3xl tracking-wide uppercase"
            style={{ color: "oklch(0.95 0.012 78)" }}
          >
            My Orders
          </h1>
        </div>
      </div>

      <div className="flex-1 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-32 rounded-xl" />
              ))}
            </div>
          ) : !orders || orders.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-24"
              data-ocid="orders.empty_state"
            >
              <Package
                className="w-16 h-16 mx-auto mb-6"
                style={{ color: "oklch(0.737 0.148 82.5)" }}
              />
              <h2
                className="font-heading font-bold text-xl uppercase tracking-wide mb-3"
                style={{ color: "oklch(0.14 0 0)" }}
              >
                No Orders Yet
              </h2>
              <p className="text-gray-500 mb-8">
                Start shopping to see your orders here.
              </p>
              <button
                type="button"
                onClick={() => navigate({ name: "products" })}
                className="btn-gold px-8 py-3.5 rounded-md text-sm font-heading font-semibold tracking-widest uppercase"
                data-ocid="orders.primary_button"
              >
                Start Shopping
              </button>
            </motion.div>
          ) : (
            <div className="space-y-4" data-ocid="orders.list">
              {orders.map((order, i) => (
                <motion.div
                  key={order.id.toString()}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="rounded-xl p-6"
                  style={{
                    backgroundColor: "oklch(0.968 0.018 80)",
                    border: "1px solid oklch(0.79 0.1 82)",
                  }}
                  data-ocid={`orders.item.${i + 1}`}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="font-heading font-bold text-sm"
                          style={{ color: "oklch(0.14 0 0)" }}
                        >
                          Order #{order.id.toString()}
                        </span>
                        <Badge
                          className={`text-xs ${
                            STATUS_STYLES[order.status] ||
                            "bg-gray-100 text-gray-700"
                          }`}
                          variant="outline"
                        >
                          {order.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-500">
                        {new Date(
                          Number(order.createdAt) / 1_000_000,
                        ).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p
                        className="font-heading font-bold text-lg"
                        style={{ color: "oklch(0.737 0.148 82.5)" }}
                      >
                        {formatPrice(order.totalAmount)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {order.items.length} item
                        {order.items.length !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>

                  <div
                    className="text-xs text-gray-500 mb-3"
                    style={{ borderTop: "1px solid oklch(0.79 0.1 82)" }}
                  >
                    <div className="pt-3">
                      <span className="font-medium">Ship to: </span>
                      {order.shipping.name}, {order.shipping.city},{" "}
                      {order.shipping.country}
                    </div>
                  </div>

                  {order.status === "Pending" && (
                    <button
                      type="button"
                      onClick={() => handleCancel(order.id)}
                      disabled={cancelMutation.isPending}
                      className="flex items-center gap-1 text-xs text-red-500 hover:text-red-600 transition-colors"
                      data-ocid={`orders.delete_button.${i + 1}`}
                    >
                      <X className="w-3 h-3" />
                      Cancel Order
                    </button>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer navigate={navigate} />
    </div>
  );
}
