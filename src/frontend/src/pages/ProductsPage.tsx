import { Search, SlidersHorizontal } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { NavigateFn } from "../App";
import type { Product } from "../backend.d";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { ProductGridSkeleton } from "../components/ProductCardSkeleton";
import {
  useProducts,
  useProductsByCategory,
  useSearchProducts,
} from "../hooks/useQueries";

const SAMPLE_PRODUCTS_STATIC: Product[] = [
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
      "100% pure silk scarf with hand-rolled edges. Vibrant jewel-tone pattern. 90x90cm. Machine washable at 30°C.",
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

const CATEGORIES = ["All", "Gifts", "Fashion", "Accessories", "Electronics"];

interface ProductsPageProps {
  navigate: NavigateFn;
  category?: string;
}

export default function ProductsPage({
  navigate,
  category,
}: ProductsPageProps) {
  const [activeCategory, setActiveCategory] = useState(category || "All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<
    "default" | "price_asc" | "price_desc" | "name"
  >("default");

  const { data: allProducts, isLoading: allLoading } = useProducts();
  const { data: catProducts, isLoading: catLoading } = useProductsByCategory(
    activeCategory !== "All" ? activeCategory : "",
  );
  const { data: searchResults, isLoading: searchLoading } =
    useSearchProducts(searchQuery);

  const isLoading = searchQuery
    ? searchLoading
    : activeCategory !== "All"
      ? catLoading
      : allLoading;

  let products: Product[] = [];
  if (searchQuery) {
    products = searchResults || [];
  } else if (activeCategory !== "All") {
    products = catProducts || [];
  } else {
    products = allProducts || [];
  }

  if (products.length === 0 && !isLoading) {
    const filtered =
      activeCategory === "All"
        ? SAMPLE_PRODUCTS_STATIC
        : SAMPLE_PRODUCTS_STATIC.filter((p) => p.category === activeCategory);
    products = searchQuery
      ? filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.description.toLowerCase().includes(searchQuery.toLowerCase()),
        )
      : filtered;
  }

  // Sort
  const sorted = [...products].sort((a, b) => {
    if (sortBy === "price_asc") return Number(a.price) - Number(b.price);
    if (sortBy === "price_desc") return Number(b.price) - Number(a.price);
    if (sortBy === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div
        className="py-12"
        style={{ backgroundColor: "oklch(0.14 0 0)" }}
        data-ocid="products.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p
              className="text-xs font-heading tracking-[0.3em] uppercase mb-2"
              style={{ color: "oklch(0.737 0.148 82.5)" }}
            >
              Our Collection
            </p>
            <h1
              className="font-heading font-bold text-3xl md:text-4xl tracking-wide uppercase"
              style={{ color: "oklch(0.95 0.012 78)" }}
            >
              {activeCategory === "All" ? "All Products" : activeCategory}
            </h1>
          </motion.div>
        </div>
      </div>

      <div className="flex-1 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Filters Row */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-9 pr-4 py-2.5 border rounded-md text-sm focus:outline-none focus:border-gold transition-colors"
                data-ocid="products.search_input"
              />
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="px-4 py-2.5 border rounded-md text-sm focus:outline-none cursor-pointer"
              data-ocid="products.select"
            >
              <option value="default">Default</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="name">Name A-Z</option>
            </select>

            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2.5 border rounded-md text-sm font-medium transition-colors hover:border-gold"
              data-ocid="products.toggle"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 flex-wrap mb-8">
            {CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-heading font-medium tracking-wide transition-all duration-200 ${
                  activeCategory === cat
                    ? "text-luxe-dark"
                    : "bg-transparent border text-gray-600 hover:border-gold hover:text-gold"
                }`}
                style={
                  activeCategory === cat
                    ? {
                        backgroundColor: "oklch(0.737 0.148 82.5)",
                        color: "oklch(0.14 0 0)",
                      }
                    : {}
                }
                data-ocid={"products.tab"}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          {isLoading ? (
            <ProductGridSkeleton count={6} />
          ) : sorted.length === 0 ? (
            <div className="text-center py-20" data-ocid="products.empty_state">
              <p className="text-gray-400 text-lg">No products found.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="mt-4 text-sm text-gold underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sorted.map((product, i) => (
                <motion.div
                  key={product.id.toString()}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                >
                  <ProductCard
                    product={product}
                    navigate={navigate}
                    index={i + 1}
                  />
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
