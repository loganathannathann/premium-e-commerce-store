# Premium E-Commerce Store

## Current State
New project. Empty workspace with only scaffold files.

## Requested Changes (Diff)

### Add
- Full e-commerce storefront with Black #111 + Gold #D4AF37 on White design
- Sticky navbar with cart icon and add-to-cart animation
- Home page with: Hero, Collections grid, Trending Products, Why Us, Testimonials, Offer Banner, Newsletter, Footer
- Product detail page: large images, price, description, Add to Cart, reviews, related products
- Cart page with item management
- Checkout page: minimal fields (name, email, address, phone), no payment processing
- User auth: register, login, profile
- Admin dashboard: manage products (CRUD), orders, users
- Motoko backend: product DB, inventory, order management, user roles

### Modify
N/A (new project)

### Remove
N/A (new project)

## Implementation Plan
1. Select `authorization` and `blob-storage` Caffeine components
2. Generate Motoko backend with:
   - Products (id, name, description, price, images, category, inventory, isFeatured)
   - Categories (Gifts, Fashion, Accessories, Electronics)
   - Orders (id, userId, items, total, status, shippingAddress, createdAt)
   - Reviews (productId, userId, rating, comment)
   - Admin role checks via authorization component
3. Frontend:
   - Design tokens: #111 black, #D4AF37 gold, white; Poppins/Montserrat headings, Inter body
   - Pages: Home, ProductDetail, Cart, Checkout, Login, Register, Profile, Admin
   - Components: Navbar (sticky, cart badge), HeroSection, CollectionsGrid, TrendingProducts, WhyUs, Testimonials, OfferBanner, Newsletter, Footer
   - Cart state managed via React context with animation on add
   - Admin dashboard with product/order/user tables and CRUD
