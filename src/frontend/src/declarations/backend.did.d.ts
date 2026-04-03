/* eslint-disable */
// @ts-nocheck
import type { ActorMethod } from '@icp-sdk/core/agent';
import type { IDL } from '@icp-sdk/core/candid';
import type { Principal } from '@icp-sdk/core/principal';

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
    items: Array<OrderItem>;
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
export type UserRole = { 'admin': null } | { 'user': null } | { 'guest': null };
export interface _CaffeineStorageRefillInformation { proposed_top_up_amount: [] | [bigint] }
export interface _CaffeineStorageRefillResult { success: [] | [boolean]; topped_up_amount: [] | [bigint] }
export interface _CaffeineStorageCreateCertificateResult { blob_hash: string; method: string }

export interface _SERVICE {
    _caffeineStorageBlobIsLive: ActorMethod<[Uint8Array | number[]], boolean>;
    _caffeineStorageBlobsToDelete: ActorMethod<[], Array<Uint8Array | number[]>>;
    _caffeineStorageConfirmBlobDeletion: ActorMethod<[Array<Uint8Array | number[]>], undefined>;
    _caffeineStorageCreateCertificate: ActorMethod<[string], _CaffeineStorageCreateCertificateResult>;
    _caffeineStorageRefillCashier: ActorMethod<[[] | [_CaffeineStorageRefillInformation]], _CaffeineStorageRefillResult>;
    _caffeineStorageUpdateGatewayPrincipals: ActorMethod<[], undefined>;
    _initializeAccessControlWithSecret: ActorMethod<[string], undefined>;
    addReview: ActorMethod<[bigint, bigint, string], bigint>;
    assignCallerUserRole: ActorMethod<[Principal, UserRole], undefined>;
    cancelOrder: ActorMethod<[bigint], boolean>;
    createProduct: ActorMethod<[string, string, bigint, string, string, bigint, boolean], bigint>;
    deleteProduct: ActorMethod<[bigint], boolean>;
    getAllOrders: ActorMethod<[], Array<Order>>;
    getAllUsers: ActorMethod<[], Array<UserProfile>>;
    getCallerUserRole: ActorMethod<[], UserRole>;
    getFeaturedProducts: ActorMethod<[], Array<Product>>;
    getMyOrders: ActorMethod<[], Array<Order>>;
    getMyProfile: ActorMethod<[], [] | [UserProfile]>;
    getNewsletterSubscribers: ActorMethod<[], Array<string>>;
    getProduct: ActorMethod<[bigint], [] | [Product]>;
    getProductReviews: ActorMethod<[bigint], Array<Review>>;
    getProducts: ActorMethod<[], Array<Product>>;
    getProductsByCategory: ActorMethod<[string], Array<Product>>;
    isCallerAdmin: ActorMethod<[], boolean>;
    placeOrder: ActorMethod<[Array<OrderItem>, ShippingAddress], bigint>;
    registerUser: ActorMethod<[string, string], undefined>;
    searchProducts: ActorMethod<[string], Array<Product>>;
    subscribeNewsletter: ActorMethod<[string], undefined>;
    updateOrderStatus: ActorMethod<[bigint, string], boolean>;
    updateProduct: ActorMethod<[bigint, string, string, bigint, string, string, bigint, boolean], boolean>;
}
export declare const idlService: IDL.ServiceClass;
export declare const idlInitArgs: IDL.Type[];
export declare const idlFactory: IDL.InterfaceFactory;
export declare const init: (args: { IDL: typeof IDL }) => IDL.Type[];
