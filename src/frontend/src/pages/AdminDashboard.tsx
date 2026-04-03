import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Loader2,
  Mail,
  Package,
  Pencil,
  Plus,
  ShoppingBag,
  Trash2,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { NavigateFn } from "../App";
import type { Product } from "../backend.d";
import Footer from "../components/Footer";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAllOrders,
  useAllUsers,
  useCreateProduct,
  useDeleteProduct,
  useIsAdmin,
  useNewsletterSubscribers,
  useProducts,
  useUpdateOrderStatus,
  useUpdateProduct,
} from "../hooks/useQueries";

const STATUS_STYLES: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-800",
  Processing: "bg-blue-100 text-blue-800",
  Shipped: "bg-purple-100 text-purple-800",
  Delivered: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
};

const ORDER_STATUSES = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];
const CATEGORIES = ["Gifts", "Fashion", "Accessories", "Electronics"];

interface AdminDashboardProps {
  navigate: NavigateFn;
}

interface ProductForm {
  name: string;
  description: string;
  price: string;
  imageUrl: string;
  category: string;
  inventoryCount: string;
  isFeatured: boolean;
}

const DEFAULT_FORM: ProductForm = {
  name: "",
  description: "",
  price: "",
  imageUrl: "",
  category: "Fashion",
  inventoryCount: "",
  isFeatured: false,
};

function formatPrice(price: bigint) {
  return `$${(Number(price) / 100).toFixed(2)}`;
}

function ProductDialog({
  product,
  onClose,
}: {
  product?: Product;
  onClose: () => void;
}) {
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();
  const [form, setForm] = useState<ProductForm>(
    product
      ? {
          name: product.name,
          description: product.description,
          price: (Number(product.price) / 100).toFixed(2),
          imageUrl: product.imageUrl,
          category: product.category,
          inventoryCount: product.inventoryCount.toString(),
          isFeatured: product.isFeatured,
        }
      : DEFAULT_FORM,
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const priceCents = BigInt(Math.round(Number.parseFloat(form.price) * 100));
    const inventory = BigInt(Number.parseInt(form.inventoryCount));

    try {
      if (product) {
        await updateMutation.mutateAsync({
          id: product.id,
          name: form.name,
          description: form.description,
          price: priceCents,
          imageUrl: form.imageUrl,
          category: form.category,
          inventoryCount: inventory,
          isFeatured: form.isFeatured,
        });
        toast.success("Product updated!");
      } else {
        await createMutation.mutateAsync({
          name: form.name,
          description: form.description,
          price: priceCents,
          imageUrl: form.imageUrl,
          category: form.category,
          inventoryCount: inventory,
          isFeatured: form.isFeatured,
        });
        toast.success("Product created!");
      }
      onClose();
    } catch {
      toast.error("Failed to save product.");
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <form onSubmit={handleSubmit} className="space-y-4" data-ocid="admin.modal">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <Label className="text-xs uppercase tracking-wide">
            Product Name *
          </Label>
          <Input
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            required
            className="mt-1"
            data-ocid="admin.input"
          />
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wide">
            Price (USD) *
          </Label>
          <Input
            type="number"
            step="0.01"
            min="0"
            value={form.price}
            onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
            required
            className="mt-1"
            placeholder="29.99"
            data-ocid="admin.input"
          />
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wide">Inventory *</Label>
          <Input
            type="number"
            min="0"
            value={form.inventoryCount}
            onChange={(e) =>
              setForm((f) => ({ ...f, inventoryCount: e.target.value }))
            }
            required
            className="mt-1"
            data-ocid="admin.input"
          />
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wide">Category *</Label>
          <Select
            value={form.category}
            onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}
          >
            <SelectTrigger className="mt-1" data-ocid="admin.select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <Switch
            checked={form.isFeatured}
            onCheckedChange={(v) => setForm((f) => ({ ...f, isFeatured: v }))}
            data-ocid="admin.switch"
          />
          <Label className="text-xs uppercase tracking-wide">Featured</Label>
        </div>
        <div className="col-span-2">
          <Label className="text-xs uppercase tracking-wide">Image URL</Label>
          <Input
            type="url"
            value={form.imageUrl}
            onChange={(e) =>
              setForm((f) => ({ ...f, imageUrl: e.target.value }))
            }
            className="mt-1"
            placeholder="https://..."
            data-ocid="admin.input"
          />
        </div>
        <div className="col-span-2">
          <Label className="text-xs uppercase tracking-wide">Description</Label>
          <Textarea
            value={form.description}
            onChange={(e) =>
              setForm((f) => ({ ...f, description: e.target.value }))
            }
            rows={3}
            className="mt-1 resize-none"
            data-ocid="admin.textarea"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-sm border rounded-md hover:bg-gray-50 transition-colors"
          data-ocid="admin.cancel_button"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="px-6 py-2 rounded-md text-sm font-heading font-semibold tracking-wide flex items-center gap-2 disabled:opacity-60"
          style={{
            backgroundColor: "oklch(0.737 0.148 82.5)",
            color: "oklch(0.14 0 0)",
          }}
          data-ocid="admin.save_button"
        >
          {isPending && <Loader2 className="w-3 h-3 animate-spin" />}
          {product ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
}

export default function AdminDashboard({ navigate }: AdminDashboardProps) {
  const { identity } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: products, isLoading: productsLoading } = useProducts();
  const { data: orders, isLoading: ordersLoading } = useAllOrders();
  const { data: users, isLoading: usersLoading } = useAllUsers();
  const { data: subscribers, isLoading: subsLoading } =
    useNewsletterSubscribers();
  const deleteMutation = useDeleteProduct();
  const updateStatusMutation = useUpdateOrderStatus();
  const [editProduct, setEditProduct] = useState<Product | undefined>(
    undefined,
  );
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  if (!identity) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <p className="text-gray-500 mb-4">
          Sign in to access the admin dashboard.
        </p>
        <button
          type="button"
          onClick={() => navigate({ name: "login" })}
          className="btn-gold px-8 py-3 rounded-md text-sm font-heading font-semibold tracking-widest uppercase"
          data-ocid="admin.primary_button"
        >
          Sign In
        </button>
      </div>
    );
  }

  if (adminLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <Skeleton className="h-8 w-48 mb-6" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <p className="text-gray-500 mb-4">You do not have admin access.</p>
        <button
          type="button"
          onClick={() => navigate({ name: "home" })}
          className="btn-gold px-8 py-3 rounded-md text-sm font-heading font-semibold tracking-widest uppercase"
          data-ocid="admin.primary_button"
        >
          Go Home
        </button>
      </div>
    );
  }

  const handleDelete = async (id: bigint) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Product deleted.");
    } catch {
      toast.error("Failed to delete product.");
    }
  };

  const handleStatusUpdate = async (orderId: bigint, status: string) => {
    try {
      await updateStatusMutation.mutateAsync({ orderId, status });
      toast.success("Order status updated.");
    } catch {
      toast.error("Failed to update status.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div
        className="py-10"
        style={{ backgroundColor: "oklch(0.14 0 0)" }}
        data-ocid="admin.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p
            className="text-xs font-heading tracking-[0.3em] uppercase mb-1"
            style={{ color: "oklch(0.737 0.148 82.5)" }}
          >
            Management
          </p>
          <h1
            className="font-heading font-bold text-3xl tracking-wide uppercase"
            style={{ color: "oklch(0.95 0.012 78)" }}
          >
            Admin Dashboard
          </h1>
        </div>
      </div>

      <div className="flex-1 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Stats Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {[
              {
                icon: Package,
                label: "Products",
                value: products?.length || 0,
              },
              {
                icon: ShoppingBag,
                label: "Orders",
                value: orders?.length || 0,
              },
              { icon: Users, label: "Users", value: users?.length || 0 },
              {
                icon: Mail,
                label: "Subscribers",
                value: subscribers?.length || 0,
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl p-5"
                style={{
                  backgroundColor: "oklch(0.968 0.018 80)",
                  border: "1px solid oklch(0.79 0.1 82)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{
                      backgroundColor: "oklch(0.737 0.148 82.5 / 0.15)",
                    }}
                  >
                    <stat.icon
                      className="w-5 h-5"
                      style={{ color: "oklch(0.737 0.148 82.5)" }}
                    />
                  </div>
                  <div>
                    <p
                      className="text-2xl font-heading font-bold"
                      style={{ color: "oklch(0.14 0 0)" }}
                    >
                      {stat.value}
                    </p>
                    <p className="text-xs text-gray-500">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Tabs defaultValue="products">
            <TabsList className="mb-6">
              <TabsTrigger value="products" data-ocid="admin.tab">
                Products
              </TabsTrigger>
              <TabsTrigger value="orders" data-ocid="admin.tab">
                Orders
              </TabsTrigger>
              <TabsTrigger value="users" data-ocid="admin.tab">
                Users
              </TabsTrigger>
              <TabsTrigger value="newsletter" data-ocid="admin.tab">
                Newsletter
              </TabsTrigger>
            </TabsList>

            {/* Products Tab */}
            <TabsContent value="products">
              <div className="flex justify-between items-center mb-4">
                <h2
                  className="font-heading font-bold text-sm tracking-widest uppercase"
                  style={{ color: "oklch(0.14 0 0)" }}
                >
                  All Products ({products?.length || 0})
                </h2>
                <Dialog open={addOpen} onOpenChange={setAddOpen}>
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-heading font-semibold"
                      style={{
                        backgroundColor: "oklch(0.737 0.148 82.5)",
                        color: "oklch(0.14 0 0)",
                      }}
                      data-ocid="admin.open_modal_button"
                    >
                      <Plus className="w-4 h-4" />
                      Add Product
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-lg">
                    <DialogHeader>
                      <DialogTitle>Add Product</DialogTitle>
                    </DialogHeader>
                    <ProductDialog onClose={() => setAddOpen(false)} />
                  </DialogContent>
                </Dialog>
              </div>

              {productsLoading ? (
                <Skeleton className="h-64 w-full" />
              ) : (
                <div className="rounded-xl overflow-hidden border">
                  <Table data-ocid="admin.table">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Stock</TableHead>
                        <TableHead>Featured</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {(products || []).map((product, i) => (
                        <TableRow
                          key={product.id.toString()}
                          data-ocid={`admin.row.${i + 1}`}
                        >
                          <TableCell className="font-medium text-sm">
                            {product.name}
                          </TableCell>
                          <TableCell className="text-sm text-gray-500">
                            {product.category}
                          </TableCell>
                          <TableCell className="text-sm">
                            {formatPrice(product.price)}
                          </TableCell>
                          <TableCell className="text-sm">
                            {Number(product.inventoryCount)}
                          </TableCell>
                          <TableCell>
                            {product.isFeatured ? (
                              <Badge
                                className="text-xs"
                                style={{
                                  backgroundColor: "oklch(0.737 0.148 82.5)",
                                  color: "oklch(0.14 0 0)",
                                }}
                              >
                                Yes
                              </Badge>
                            ) : (
                              <span className="text-xs text-gray-400">No</span>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Dialog
                                open={
                                  editOpen && editProduct?.id === product.id
                                }
                                onOpenChange={(open) => {
                                  setEditOpen(open);
                                  if (!open) setEditProduct(undefined);
                                }}
                              >
                                <DialogTrigger asChild>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditProduct(product);
                                      setEditOpen(true);
                                    }}
                                    className="p-1.5 rounded hover:bg-gray-100 transition-colors"
                                    aria-label="Edit"
                                    data-ocid={`admin.edit_button.${i + 1}`}
                                  >
                                    <Pencil className="w-4 h-4 text-gray-600" />
                                  </button>
                                </DialogTrigger>
                                <DialogContent className="max-w-lg">
                                  <DialogHeader>
                                    <DialogTitle>Edit Product</DialogTitle>
                                  </DialogHeader>
                                  {editProduct && (
                                    <ProductDialog
                                      product={editProduct}
                                      onClose={() => {
                                        setEditOpen(false);
                                        setEditProduct(undefined);
                                      }}
                                    />
                                  )}
                                </DialogContent>
                              </Dialog>

                              <button
                                type="button"
                                onClick={() => handleDelete(product.id)}
                                className="p-1.5 rounded hover:bg-red-50 transition-colors"
                                aria-label="Delete"
                                data-ocid={`admin.delete_button.${i + 1}`}
                              >
                                <Trash2 className="w-4 h-4 text-red-500" />
                              </button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </TabsContent>

            {/* Orders Tab */}
            <TabsContent value="orders">
              <h2
                className="font-heading font-bold text-sm tracking-widest uppercase mb-4"
                style={{ color: "oklch(0.14 0 0)" }}
              >
                All Orders ({orders?.length || 0})
              </h2>
              {ordersLoading ? (
                <Skeleton className="h-64 w-full" />
              ) : (
                <div className="rounded-xl overflow-hidden border">
                  <Table data-ocid="admin.table">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {(orders || []).map((order, i) => (
                        <TableRow
                          key={order.id.toString()}
                          data-ocid={`admin.row.${i + 1}`}
                        >
                          <TableCell className="font-mono text-xs">
                            #{order.id.toString()}
                          </TableCell>
                          <TableCell className="text-sm">
                            {order.shipping.name}
                            <br />
                            <span className="text-xs text-gray-500">
                              {order.shipping.email}
                            </span>
                          </TableCell>
                          <TableCell className="text-xs text-gray-500">
                            {new Date(
                              Number(order.createdAt) / 1_000_000,
                            ).toLocaleDateString()}
                          </TableCell>
                          <TableCell className="font-medium">
                            {formatPrice(order.totalAmount)}
                          </TableCell>
                          <TableCell>
                            <Select
                              value={order.status}
                              onValueChange={(v) =>
                                handleStatusUpdate(order.id, v)
                              }
                            >
                              <SelectTrigger
                                className={`w-36 h-7 text-xs ${
                                  STATUS_STYLES[order.status] ||
                                  "bg-gray-100 text-gray-700"
                                }`}
                                data-ocid={`admin.select.${i + 1}`}
                              >
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {ORDER_STATUSES.map((s) => (
                                  <SelectItem key={s} value={s}>
                                    {s}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </TabsContent>

            {/* Users Tab */}
            <TabsContent value="users">
              <h2
                className="font-heading font-bold text-sm tracking-widest uppercase mb-4"
                style={{ color: "oklch(0.14 0 0)" }}
              >
                All Users ({users?.length || 0})
              </h2>
              {usersLoading ? (
                <Skeleton className="h-64 w-full" />
              ) : (
                <div className="rounded-xl overflow-hidden border">
                  <Table data-ocid="admin.table">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Principal</TableHead>
                        <TableHead>Joined</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {(users || []).map((user, i) => (
                        <TableRow
                          key={user.principal.toString()}
                          data-ocid={`admin.row.${i + 1}`}
                        >
                          <TableCell className="font-medium text-sm">
                            {user.displayName}
                          </TableCell>
                          <TableCell className="text-sm text-gray-500">
                            {user.email || "—"}
                          </TableCell>
                          <TableCell className="font-mono text-xs text-gray-400 max-w-[160px] truncate">
                            {user.principal.toString()}
                          </TableCell>
                          <TableCell className="text-xs text-gray-500">
                            {new Date(
                              Number(user.createdAt) / 1_000_000,
                            ).toLocaleDateString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </TabsContent>

            {/* Newsletter Tab */}
            <TabsContent value="newsletter">
              <h2
                className="font-heading font-bold text-sm tracking-widest uppercase mb-4"
                style={{ color: "oklch(0.14 0 0)" }}
              >
                Newsletter Subscribers ({subscribers?.length || 0})
              </h2>
              {subsLoading ? (
                <Skeleton className="h-64 w-full" />
              ) : !subscribers || subscribers.length === 0 ? (
                <div
                  className="text-center py-12"
                  data-ocid="admin.empty_state"
                >
                  <Mail className="w-10 h-10 mx-auto mb-3 text-gray-300" />
                  <p className="text-gray-500">No subscribers yet.</p>
                </div>
              ) : (
                <div className="rounded-xl overflow-hidden border">
                  <Table data-ocid="admin.table">
                    <TableHeader>
                      <TableRow>
                        <TableHead>#</TableHead>
                        <TableHead>Email</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {subscribers.map((email, i) => (
                        <TableRow key={email} data-ocid={`admin.row.${i + 1}`}>
                          <TableCell className="text-sm text-gray-500">
                            {i + 1}
                          </TableCell>
                          <TableCell className="text-sm">{email}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer navigate={navigate} />
    </div>
  );
}
