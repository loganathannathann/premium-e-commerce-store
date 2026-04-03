import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;

export interface Product {
    id: bigint;
    name: string;
    description: string;
    price: bigint;
    imageUrl: string;
    category: string;
    inventoryCount: bigint;
    isFeatured: boolean;
    createdAt: bigint;
}

export interface OrderItem {
    productId: bigint;
    quantity: bigint;
    priceAtPurchase: bigint;
}

export interface ShippingAddress {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    country: string;
}

export interface Order {
    id: bigint;
    userId: Principal;
    items: OrderItem[];
    totalAmount: bigint;
    status: string;
    shipping: ShippingAddress;
    createdAt: bigint;
}

export interface Review {
    id: bigint;
    productId: bigint;
    userId: Principal;
    rating: bigint;
    comment: string;
    createdAt: bigint;
}

export interface UserProfile {
    principal: Principal;
    displayName: string;
    email: string;
    createdAt: bigint;
}

export type UserRole = { admin: null } | { user: null } | { guest: null };

export interface backendInterface {
    // Auth
    _initializeAccessControlWithSecret(userSecret: string): Promise<void>;
    getCallerUserRole(): Promise<UserRole>;
    isCallerAdmin(): Promise<boolean>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;

    // Products
    getProducts(): Promise<Product[]>;
    getFeaturedProducts(): Promise<Product[]>;
    getProductsByCategory(category: string): Promise<Product[]>;
    getProduct(id: bigint): Promise<Option<Product>>;
    searchProducts(searchQuery: string): Promise<Product[]>;
    createProduct(name: string, description: string, price: bigint, imageUrl: string, category: string, inventoryCount: bigint, isFeatured: boolean): Promise<bigint>;
    updateProduct(id: bigint, name: string, description: string, price: bigint, imageUrl: string, category: string, inventoryCount: bigint, isFeatured: boolean): Promise<boolean>;
    deleteProduct(id: bigint): Promise<boolean>;

    // User
    registerUser(displayName: string, email: string): Promise<void>;
    getMyProfile(): Promise<Option<UserProfile>>;
    getAllUsers(): Promise<UserProfile[]>;

    // Orders
    placeOrder(items: OrderItem[], shipping: ShippingAddress): Promise<bigint>;
    getMyOrders(): Promise<Order[]>;
    getAllOrders(): Promise<Order[]>;
    updateOrderStatus(orderId: bigint, status: string): Promise<boolean>;
    cancelOrder(orderId: bigint): Promise<boolean>;

    // Reviews
    addReview(productId: bigint, rating: bigint, comment: string): Promise<bigint>;
    getProductReviews(productId: bigint): Promise<Review[]>;

    // Newsletter
    subscribeNewsletter(email: string): Promise<void>;
    getNewsletterSubscribers(): Promise<string[]>;
}
