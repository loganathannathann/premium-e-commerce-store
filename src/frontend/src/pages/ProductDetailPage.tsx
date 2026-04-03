import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { ChevronLeft, Minus, Plus, ShoppingCart, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { NavigateFn } from "../App";
import type { Product } from "../backend.d";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import StarRating from "../components/StarRating";
import { useCart } from "../context/CartContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAddReview,
  useProduct,
  useProductReviews,
  useProductsByCategory,
} from "../hooks/useQueries";

const STATIC_PRODUCTS: Product[] = [
  {
    id: 1n,
    name: "Gold Automatic Watch",
    price: 24900n,
    category: "Accessories",
    imageUrl: "/assets/generated/product-watch.dim_600x600.jpg",
    isFeatured: true,
    inventoryCount: 10n,
    description:
      "Elegant gold automatic timepiece with Swiss movement. Water resistant to 50m. Comes with premium leather strap and gift box.",
    createdAt: 0n,
  },
  {
    id: 2n,
    name: "Cognac Leather Handbag",
    price: 18900n,
    category: "Fashion",
    imageUrl: "/assets/generated/product-handbag.dim_600x600.jpg",
    isFeatured: true,
    inventoryCount: 8n,
    description:
      "Full-grain leather handbag with gold-tone hardware. Spacious interior with multiple pockets. Comes in a dust bag.",
    createdAt: 0n,
  },
  {
    id: 3n,
    name: "Pro Wireless Headphones",
    price: 29900n,
    category: "Electronics",
    imageUrl: "/assets/generated/product-headphones.dim_600x600.jpg",
    isFeatured: true,
    inventoryCount: 15n,
    description:
      "40-hour battery life, active noise cancellation, spatial audio. Foldable design for travel. USB-C fast charge.",
    createdAt: 0n,
  },
  {
    id: 4n,
    name: "Noir Signature Perfume",
    price: 9900n,
    category: "Accessories",
    imageUrl: "/assets/generated/product-perfume.dim_600x600.jpg",
    isFeatured: false,
    inventoryCount: 20n,
    description:
      "An intoxicating blend of oud, amber, and sandalwood. Long-lasting 100ml Eau de Parfum. Luxurious glass flacon.",
    createdAt: 0n,
  },
  {
    id: 5n,
    name: "Silk Luxe Scarf",
    price: 6900n,
    category: "Fashion",
    imageUrl: "/assets/generated/product-scarf.dim_600x600.jpg",
    isFeatured: false,
    inventoryCount: 25n,
    description:
      "100% pure silk scarf with hand-rolled edges. Vibrant jewel-tone pattern. 90x90cm.",
    createdAt: 0n,
  },
  {
    id: 6n,
    name: "Spa & Wellness Gift Set",
    price: 8900n,
    category: "Gifts",
    imageUrl: "/assets/generated/product-giftset.dim_600x600.jpg",
    isFeatured: false,
    inventoryCount: 12n,
    description:
      "Curated spa kit with bath salts, candles, face mask, and body oil. Beautifully packaged in a keepsake gift box.",
    createdAt: 0n,
  },
];

interface ProductDetailPageProps {
  navigate: NavigateFn;
  productId: bigint;
}

function formatPrice(price: bigint) {
  return `$${(Number(price) / 100).toFixed(2)}`;
}

export default function ProductDetailPage({
  navigate,
  productId,
}: ProductDetailPageProps) {
  const [qty, setQty] = useState(1);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  const { data: fetchedProduct, isLoading } = useProduct(productId);
  const { data: reviews } = useProductReviews(productId);
  const { identity } = useInternetIdentity();
  const { addToCart } = useCart();
  const addReviewMutation = useAddReview();

  // Fallback to static
  const product =
    fetchedProduct ||
    STATIC_PRODUCTS.find((p) => p.id === productId) ||
    STATIC_PRODUCTS[0];

  const { data: relatedProducts } = useProductsByCategory(
    product?.category || "",
  );

  const related = (
    relatedProducts?.filter((p) => p.id !== product?.id) ||
    STATIC_PRODUCTS.filter(
      (p) => p.id !== product?.id && p.category === product?.category,
    )
  ).slice(0, 3);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, qty);
    toast.success(`${product.name} added to cart!`);
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identity) {
      navigate({ name: "login" });
      return;
    }
    try {
      await addReviewMutation.mutateAsync({
        productId,
        rating: BigInt(reviewRating),
        comment: reviewComment,
      });
      toast.success("Review submitted!");
      setReviewComment("");
      setReviewRating(5);
    } catch {
      toast.error("Failed to submit review.");
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <Skeleton className="aspect-square rounded-xl" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Product not found.</p>
        <button
          type="button"
          onClick={() => navigate({ name: "products" })}
          className="mt-4 text-gold underline"
        >
          Back to shop
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <button
            type="button"
            onClick={() => navigate({ name: "products" })}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-gold transition-colors mb-8"
            data-ocid="product.link"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Shop
          </button>

          {/* Product Main */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div
                className="rounded-2xl overflow-hidden aspect-square"
                style={{
                  backgroundColor: "oklch(0.968 0.018 80)",
                  border: "1px solid oklch(0.79 0.1 82)",
                }}
              >
                <img
                  src={
                    product.imageUrl ||
                    "/assets/generated/product-watch.dim_600x600.jpg"
                  }
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      "/assets/generated/product-watch.dim_600x600.jpg";
                  }}
                />
              </div>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col justify-center"
              data-ocid="product.card"
            >
              <Badge
                variant="outline"
                className="w-fit mb-3 text-xs uppercase tracking-widest"
                style={{
                  borderColor: "oklch(0.737 0.148 82.5)",
                  color: "oklch(0.737 0.148 82.5)",
                }}
              >
                {product.category}
              </Badge>

              <h1
                className="font-heading font-bold text-3xl md:text-4xl tracking-wide mb-3"
                style={{ color: "oklch(0.14 0 0)" }}
              >
                {product.name}
              </h1>

              <div className="flex items-center gap-3 mb-4">
                <StarRating rating={4} size={16} />
                <span className="text-sm text-gray-500">
                  {reviews?.length ?? 0} reviews
                </span>
              </div>

              <div
                className="font-heading font-bold text-3xl mb-6"
                style={{ color: "oklch(0.14 0 0)" }}
              >
                {formatPrice(product.price)}
              </div>

              <p className="text-gray-600 text-base leading-relaxed mb-6">
                {product.description}
              </p>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-sm font-medium text-gray-700">Qty:</span>
                <div className="flex items-center border rounded-md overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3 py-2 hover:bg-gray-50 transition-colors"
                    aria-label="Decrease quantity"
                    data-ocid="product.button"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 text-sm font-medium min-w-[3rem] text-center">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(10, q + 1))}
                    className="px-3 py-2 hover:bg-gray-50 transition-colors"
                    aria-label="Increase quantity"
                    data-ocid="product.button"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                {product.inventoryCount > 0n ? (
                  <span className="text-sm text-green-600">
                    {Number(product.inventoryCount)} in stock
                  </span>
                ) : (
                  <span className="text-sm text-red-500">Out of stock</span>
                )}
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.inventoryCount === 0n}
                className="flex items-center justify-center gap-2 py-4 px-8 rounded-md font-heading font-semibold text-sm tracking-widest uppercase transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed w-full"
                style={{
                  backgroundColor: "oklch(0.737 0.148 82.5)",
                  color: "oklch(0.14 0 0)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "oklch(0.81 0.14 84)";
                  (e.currentTarget as HTMLButtonElement).style.transform =
                    "translateY(-2px)";
                  (e.currentTarget as HTMLButtonElement).style.boxShadow =
                    "0 8px 24px rgba(212,175,55,0.4)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    "oklch(0.737 0.148 82.5)";
                  (e.currentTarget as HTMLButtonElement).style.transform =
                    "none";
                  (e.currentTarget as HTMLButtonElement).style.boxShadow =
                    "none";
                }}
                data-ocid="product.primary_button"
              >
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </button>
            </motion.div>
          </div>

          {/* Reviews */}
          <div className="mb-20">
            <h2
              className="font-heading font-bold text-xl tracking-wide uppercase mb-8"
              style={{ color: "oklch(0.14 0 0)" }}
            >
              Customer Reviews
            </h2>

            {/* Review list */}
            {reviews && reviews.length > 0 ? (
              <div className="space-y-4 mb-8">
                {reviews.map((review) => (
                  <div
                    key={review.id.toString()}
                    className="p-5 rounded-xl bg-luxe-ivory border border-luxe-ivory-border"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <StarRating rating={Number(review.rating)} size={14} />
                      <span className="text-xs text-gray-500">
                        {new Date(
                          Number(review.createdAt) / 1_000_000,
                        ).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div
                className="mb-8 p-6 rounded-xl text-center"
                style={{ backgroundColor: "oklch(0.968 0.018 80)" }}
                data-ocid="product.empty_state"
              >
                <Star
                  className="w-8 h-8 mx-auto mb-2"
                  style={{ color: "oklch(0.737 0.148 82.5)" }}
                />
                <p className="text-gray-500 text-sm">
                  No reviews yet. Be the first!
                </p>
              </div>
            )}

            {/* Write a review */}
            <div
              className="p-6 rounded-xl"
              style={{
                backgroundColor: "oklch(0.968 0.018 80)",
                border: "1px solid oklch(0.79 0.1 82)",
              }}
            >
              <h3
                className="font-heading font-semibold text-sm tracking-wide uppercase mb-4"
                style={{ color: "oklch(0.14 0 0)" }}
              >
                Write a Review
              </h3>
              {identity ? (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div>
                    <label
                      htmlFor="star-rating"
                      className="text-sm text-gray-600 mb-2 block"
                    >
                      Your Rating
                    </label>
                    <StarRating
                      rating={reviewRating}
                      size={24}
                      interactive
                      onChange={setReviewRating}
                    />
                  </div>
                  <Textarea
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share your experience..."
                    required
                    className="resize-none"
                    rows={3}
                    data-ocid="product.textarea"
                  />
                  <button
                    type="submit"
                    disabled={addReviewMutation.isPending}
                    className="btn-gold px-6 py-2.5 rounded-md text-sm font-heading font-semibold tracking-wide"
                    data-ocid="product.submit_button"
                  >
                    {addReviewMutation.isPending
                      ? "Submitting..."
                      : "Submit Review"}
                  </button>
                </form>
              ) : (
                <div className="text-center py-4">
                  <p className="text-sm text-gray-500 mb-3">
                    Sign in to write a review
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate({ name: "login" })}
                    className="btn-gold px-6 py-2 rounded-md text-sm font-heading font-semibold"
                    data-ocid="product.button"
                  >
                    Sign In
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div className="mb-12">
              <h2
                className="font-heading font-bold text-xl tracking-wide uppercase mb-8"
                style={{ color: "oklch(0.14 0 0)" }}
              >
                You May Also Like
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((p, i) => (
                  <ProductCard
                    key={p.id.toString()}
                    product={p}
                    navigate={navigate}
                    index={i + 1}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer navigate={navigate} />
    </div>
  );
}
