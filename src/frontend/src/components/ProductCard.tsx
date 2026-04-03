import { ShoppingCart, Star } from "lucide-react";
import { toast } from "sonner";
import type { NavigateFn } from "../App";
import type { Product } from "../backend.d";
import { useCart } from "../context/CartContext";

interface ProductCardProps {
  product: Product;
  navigate: NavigateFn;
  index?: number;
}

function formatPrice(price: bigint) {
  return `$${(Number(price) / 100).toFixed(2)}`;
}

export default function ProductCard({
  product,
  navigate,
  index = 1,
}: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  const imgSrc =
    product.imageUrl || "/assets/generated/product-watch.dim_600x600.jpg";

  return (
    <button
      type="button"
      className="product-card cursor-pointer group w-full text-left"
      onClick={() => navigate({ name: "product", id: product.id })}
      data-ocid={`product.item.${index}`}
    >
      <div className="relative overflow-hidden aspect-square bg-luxe-ivory">
        <img
          src={imgSrc}
          alt={product.name}
          className="product-image w-full h-full object-cover"
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              "/assets/generated/product-watch.dim_600x600.jpg";
          }}
        />
        {product.isFeatured && (
          <div
            className="absolute top-3 left-3 text-xs font-heading font-semibold px-2 py-1 rounded"
            style={{
              backgroundColor: "oklch(0.737 0.148 82.5)",
              color: "oklch(0.14 0 0)",
            }}
          >
            FEATURED
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center gap-1 mb-1">
          {["1", "2", "3", "4", "5"].map((star, i) => (
            <Star
              key={star}
              className={`w-3 h-3 ${
                i < 4 ? "fill-current text-gold" : "text-gray-300"
              }`}
              strokeWidth={0}
            />
          ))}
          <span className="text-xs text-luxe-muted ml-1">(4.0)</span>
        </div>

        <h3 className="font-heading font-semibold text-sm text-gray-900 truncate mb-1">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 mb-2 capitalize">
          {product.category}
        </p>

        <div className="flex items-center justify-between">
          <span
            className="font-heading font-bold text-base"
            style={{ color: "oklch(0.14 0 0)" }}
          >
            {formatPrice(product.price)}
          </span>
          {product.inventoryCount > 0n ? (
            <span className="text-xs text-green-600">In Stock</span>
          ) : (
            <span className="text-xs text-red-500">Out of Stock</span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={product.inventoryCount === 0n}
          className="mt-3 w-full py-2 text-xs font-heading font-semibold tracking-wider uppercase transition-all duration-200 rounded"
          style={{
            backgroundColor: "oklch(0.737 0.148 82.5)",
            color: "oklch(0.14 0 0)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor =
              "oklch(0.81 0.14 84)";
            (e.currentTarget as HTMLButtonElement).style.transform =
              "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor =
              "oklch(0.737 0.148 82.5)";
            (e.currentTarget as HTMLButtonElement).style.transform = "none";
          }}
          data-ocid={`product.button.${index}`}
        >
          <span className="flex items-center justify-center gap-1.5">
            <ShoppingCart className="w-3 h-3" />
            Quick Add
          </span>
        </button>
      </div>
    </button>
  );
}
