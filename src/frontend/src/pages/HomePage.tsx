import {
  Award,
  Crown,
  RefreshCw,
  ShieldCheck,
  Star,
  ThumbsUp,
  Truck,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { NavigateFn } from "../App";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { ProductGridSkeleton } from "../components/ProductCardSkeleton";
import StarRating from "../components/StarRating";
import { useFeaturedProducts } from "../hooks/useQueries";
import { useSubscribeNewsletter } from "../hooks/useQueries";

const SAMPLE_PRODUCTS_STATIC = [
  {
    id: 1n,
    name: "Gold Automatic Watch",
    price: 24900n,
    category: "Accessories",
    imageUrl: "/assets/generated/product-watch.dim_600x600.jpg",
    isFeatured: true,
    inventoryCount: 10n,
    description: "Elegant gold automatic timepiece",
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
    description: "Premium leather handbag",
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
    description: "Noise-cancelling wireless headphones",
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
    description: "Luxurious signature fragrance",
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
    description: "Premium silk fashion scarf",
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
    description: "Curated spa and wellness gift set",
    createdAt: 0n,
  },
];

const trustBadges = [
  { icon: Truck, label: "Free Delivery" },
  { icon: ShieldCheck, label: "Secure Checkout" },
  { icon: Star, label: "Trusted Reviews" },
  { icon: RefreshCw, label: "Easy Returns" },
];

const categories = [
  {
    name: "Gifts",
    img: "/assets/generated/category-gifts.dim_600x400.jpg",
    desc: "Thoughtfully curated",
  },
  {
    name: "Fashion",
    img: "/assets/generated/category-fashion.dim_600x400.jpg",
    desc: "Elevated wardrobe",
  },
  {
    name: "Accessories",
    img: "/assets/generated/category-accessories.dim_600x400.jpg",
    desc: "Finishing touches",
  },
  {
    name: "Electronics",
    img: "/assets/generated/category-electronics.dim_600x400.jpg",
    desc: "Cutting-edge tech",
  },
];

const whyUsItems = [
  {
    icon: Zap,
    title: "Fast Delivery",
    desc: "Free express shipping on all orders over $50. Delivered in 2-3 business days.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    desc: "100% encrypted checkout. Your data is always safe with us.",
  },
  {
    icon: ThumbsUp,
    title: "Trusted Reviews",
    desc: "Thousands of verified customer reviews. Shop with confidence.",
  },
  {
    icon: Crown,
    title: "Quality Products",
    desc: "Every item is hand-selected for premium quality and craftsmanship.",
  },
];

const testimonials = [
  {
    name: "Sophia Laurent",
    rating: 5,
    quote:
      "Absolutely obsessed with my new watch. The quality is unmatched and delivery was lightning fast. LUXE has become my go-to for gifts.",
    initials: "SL",
  },
  {
    name: "Marcus Chen",
    rating: 5,
    quote:
      "Ordered the wireless headphones and I am blown away. Incredible sound quality, premium packaging, and the customer service is top-notch.",
    initials: "MC",
  },
  {
    name: "Aria Williams",
    rating: 5,
    quote:
      "The spa gift set was perfect for my mom's birthday. She loved every item. Will definitely be shopping here again and again.",
    initials: "AW",
  },
];

interface HomePageProps {
  navigate: NavigateFn;
}

export default function HomePage({ navigate }: HomePageProps) {
  const { data: featuredProducts, isLoading } = useFeaturedProducts();
  const [email, setEmail] = useState("");
  const subscribeMutation = useSubscribeNewsletter();

  const displayProducts =
    featuredProducts && featuredProducts.length > 0
      ? featuredProducts
      : SAMPLE_PRODUCTS_STATIC;

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      await subscribeMutation.mutateAsync(email);
      toast.success("You're subscribed! Welcome to LUXE.");
      setEmail("");
    } catch {
      toast.error("Failed to subscribe. Please try again.");
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section
        className="luxe-section-dark relative overflow-hidden"
        style={{ minHeight: "calc(100vh - 64px)" }}
        data-ocid="hero.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="order-2 lg:order-1"
            >
              <p
                className="text-xs font-heading tracking-[0.3em] uppercase mb-4"
                style={{ color: "oklch(0.737 0.148 82.5)" }}
              >
                Premium Collection 2026
              </p>
              <h1
                className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6 uppercase tracking-tight"
                style={{ color: "oklch(0.737 0.148 82.5)" }}
              >
                Shop Smarter.
                <br />
                <span style={{ color: "oklch(0.95 0.012 78)" }}>
                  Live Better.
                </span>
              </h1>
              <p
                className="text-base md:text-lg leading-relaxed mb-10 max-w-lg"
                style={{ color: "oklch(0.73 0.015 72)" }}
              >
                Discover handpicked premium products — from luxury fashion and
                accessories to cutting-edge electronics. Every purchase is a
                step up in quality.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => navigate({ name: "products" })}
                  className="btn-gold px-8 py-3.5 rounded-md text-sm font-heading font-semibold tracking-widest uppercase"
                  data-ocid="hero.primary_button"
                >
                  Shop Now
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ name: "products" })}
                  className="btn-gold-outline px-8 py-3.5 rounded-md text-sm font-heading font-semibold tracking-widest uppercase"
                  data-ocid="hero.secondary_button"
                >
                  Explore Collections
                </button>
              </div>
            </motion.div>

            {/* Right: Image */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
              className="order-1 lg:order-2"
            >
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, oklch(0.737 0.148 82.5 / 0.15) 0%, transparent 70%)",
                  }}
                />
                <img
                  src="/assets/generated/hero-luxury-products.dim_900x700.jpg"
                  alt="Premium luxury products"
                  className="relative w-full rounded-2xl object-cover shadow-2xl"
                  style={{ maxHeight: "520px", objectFit: "cover" }}
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="border-t" style={{ borderColor: "oklch(0.22 0 0)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {trustBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-3 justify-center md:justify-start"
                >
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: "oklch(0.737 0.148 82.5 / 0.15)",
                    }}
                  >
                    <badge.icon
                      className="w-4 h-4"
                      style={{ color: "oklch(0.737 0.148 82.5)" }}
                    />
                  </div>
                  <span
                    className="text-sm font-medium"
                    style={{ color: "oklch(0.95 0.012 78)" }}
                  >
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="bg-white py-20" data-ocid="collections.section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p
              className="text-xs font-heading tracking-[0.3em] uppercase mb-2"
              style={{ color: "oklch(0.737 0.148 82.5)" }}
            >
              Curated For You
            </p>
            <h2
              className="font-heading font-bold text-3xl md:text-4xl tracking-wide uppercase"
              style={{ color: "oklch(0.14 0 0)" }}
            >
              Shop by Collection
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {categories.map((cat, i) => (
              <motion.button
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                viewport={{ once: true }}
                onClick={() =>
                  navigate({ name: "products", category: cat.name })
                }
                className="group relative overflow-hidden rounded-xl aspect-[3/4] cursor-pointer"
                data-ocid={`collections.item.${i + 1}`}
              >
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)",
                  }}
                />
                <div
                  className="absolute inset-0 border-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ borderColor: "oklch(0.737 0.148 82.5)" }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-left">
                  <h3
                    className="font-heading font-bold text-base md:text-lg tracking-wide uppercase"
                    style={{ color: "oklch(0.737 0.148 82.5)" }}
                  >
                    {cat.name}
                  </h3>
                  <p className="text-xs mt-0.5 text-white/70">{cat.desc}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="luxe-section-dark py-20" data-ocid="trending.section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <p
                className="text-xs font-heading tracking-[0.3em] uppercase mb-2"
                style={{ color: "oklch(0.737 0.148 82.5)" }}
              >
                Most Wanted
              </p>
              <h2
                className="font-heading font-bold text-3xl md:text-4xl tracking-wide uppercase"
                style={{ color: "oklch(0.95 0.012 78)" }}
              >
                Trending Now
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ name: "products" })}
              className="hidden sm:block text-sm font-heading tracking-wide transition-colors"
              style={{ color: "oklch(0.737 0.148 82.5)" }}
            >
              View All &rarr;
            </button>
          </motion.div>

          {isLoading ? (
            <ProductGridSkeleton count={3} />
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="trending.list"
            >
              {displayProducts.slice(0, 6).map((product, i) => (
                <motion.div
                  key={product.id.toString()}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  viewport={{ once: true }}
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

          <div className="mt-10 text-center sm:hidden">
            <button
              type="button"
              onClick={() => navigate({ name: "products" })}
              className="btn-gold px-8 py-3 rounded-md text-sm font-heading font-semibold tracking-widest uppercase"
            >
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-white py-20" data-ocid="whyus.section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p
              className="text-xs font-heading tracking-[0.3em] uppercase mb-2"
              style={{ color: "oklch(0.737 0.148 82.5)" }}
            >
              Our Promise
            </p>
            <h2
              className="font-heading font-bold text-3xl md:text-4xl tracking-wide uppercase"
              style={{ color: "oklch(0.14 0 0)" }}
            >
              Why Choose LUXE
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUsItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: "oklch(0.737 0.148 82.5 / 0.12)",
                  }}
                >
                  <item.icon
                    className="w-7 h-7"
                    style={{ color: "oklch(0.737 0.148 82.5)" }}
                  />
                </div>
                <h3
                  className="font-heading font-bold text-base tracking-wide uppercase mb-3"
                  style={{ color: "oklch(0.14 0 0)" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="luxe-section-dark py-20"
        data-ocid="testimonials.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p
              className="text-xs font-heading tracking-[0.3em] uppercase mb-2"
              style={{ color: "oklch(0.737 0.148 82.5)" }}
            >
              What They Say
            </p>
            <h2
              className="font-heading font-bold text-3xl md:text-4xl tracking-wide uppercase"
              style={{ color: "oklch(0.95 0.012 78)" }}
            >
              Customer Stories
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="rounded-xl p-7 relative"
                style={{
                  backgroundColor: "oklch(0.18 0 0)",
                  border: "1px solid oklch(0.737 0.148 82.5 / 0.2)",
                }}
                data-ocid={`testimonials.item.${i + 1}`}
              >
                <div
                  className="absolute -top-3 left-6 text-4xl font-heading"
                  style={{ color: "oklch(0.737 0.148 82.5)" }}
                >
                  &ldquo;
                </div>
                <StarRating rating={t.rating} size={14} />
                <p
                  className="text-sm leading-relaxed mt-4 mb-5"
                  style={{ color: "oklch(0.73 0.015 72)" }}
                >
                  {t.quote}
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center font-heading font-bold text-xs"
                    style={{
                      backgroundColor: "oklch(0.737 0.148 82.5)",
                      color: "oklch(0.14 0 0)",
                    }}
                  >
                    {t.initials}
                  </div>
                  <span
                    className="text-sm font-medium"
                    style={{ color: "oklch(0.95 0.012 78)" }}
                  >
                    {t.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Offer Banner */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ backgroundColor: "oklch(0.737 0.148 82.5)" }}
        data-ocid="offer.section"
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, white 0%, transparent 50%), radial-gradient(circle at 80% 50%, white 0%, transparent 50%)",
          }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative"
        >
          <p
            className="text-xs font-heading tracking-[0.3em] uppercase mb-2"
            style={{ color: "oklch(0.2 0 0 / 0.7)" }}
          >
            Limited Time
          </p>
          <h2
            className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight mb-4"
            style={{ color: "oklch(0.1 0 0)" }}
          >
            20% Off Your First Order
          </h2>
          <p
            className="text-base mb-8"
            style={{ color: "oklch(0.2 0 0 / 0.75)" }}
          >
            Use code <strong>LUXE20</strong> at checkout. Limited time offer for
            new customers.
          </p>
          <button
            type="button"
            onClick={() => navigate({ name: "products" })}
            className="px-10 py-4 rounded-md font-heading font-bold text-sm tracking-widest uppercase transition-all duration-200 hover:-translate-y-1"
            style={{
              backgroundColor: "oklch(0.1 0 0)",
              color: "oklch(0.737 0.148 82.5)",
            }}
            data-ocid="offer.primary_button"
          >
            Claim Offer
          </button>
        </motion.div>
      </section>

      {/* Newsletter */}
      <section className="bg-white py-20" data-ocid="newsletter.section">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <p
              className="text-xs font-heading tracking-[0.3em] uppercase mb-2"
              style={{ color: "oklch(0.737 0.148 82.5)" }}
            >
              Stay Connected
            </p>
            <h2
              className="font-heading font-bold text-3xl md:text-4xl tracking-wide uppercase mb-3"
              style={{ color: "oklch(0.14 0 0)" }}
            >
              Stay in the Loop
            </h2>
            <p className="text-gray-500 text-base mb-8">
              Get exclusive offers, new arrivals, and style inspiration
              delivered straight to your inbox.
            </p>
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-5 py-3 rounded-md border text-sm focus:outline-none transition-colors"
                style={{ borderColor: "oklch(0.737 0.148 82.5 / 0.4)" }}
                data-ocid="newsletter.input"
              />
              <button
                type="submit"
                disabled={subscribeMutation.isPending}
                className="btn-gold px-6 py-3 rounded-md text-sm font-heading font-semibold tracking-widest uppercase flex-shrink-0"
                data-ocid="newsletter.submit_button"
              >
                {subscribeMutation.isPending ? "Subscribing..." : "Subscribe"}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer navigate={navigate} />
    </div>
  );
}
