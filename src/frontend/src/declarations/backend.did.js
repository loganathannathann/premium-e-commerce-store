/* eslint-disable */
// @ts-nocheck
export const idlFactory = ({ IDL }) => {
  const Product = IDL.Record({
    id: IDL.Nat,
    name: IDL.Text,
    description: IDL.Text,
    price: IDL.Nat,
    imageUrl: IDL.Text,
    category: IDL.Text,
    inventoryCount: IDL.Nat,
    isFeatured: IDL.Bool,
    createdAt: IDL.Int,
  });
  const OrderItem = IDL.Record({
    productId: IDL.Nat,
    quantity: IDL.Nat,
    priceAtPurchase: IDL.Nat,
  });
  const ShippingAddress = IDL.Record({
    name: IDL.Text,
    email: IDL.Text,
    phone: IDL.Text,
    address: IDL.Text,
    city: IDL.Text,
    country: IDL.Text,
  });
  const Order = IDL.Record({
    id: IDL.Nat,
    userId: IDL.Principal,
    items: IDL.Vec(OrderItem),
    totalAmount: IDL.Nat,
    status: IDL.Text,
    shipping: ShippingAddress,
    createdAt: IDL.Int,
  });
  const Review = IDL.Record({
    id: IDL.Nat,
    productId: IDL.Nat,
    userId: IDL.Principal,
    rating: IDL.Nat,
    comment: IDL.Text,
    createdAt: IDL.Int,
  });
  const UserProfile = IDL.Record({
    principal: IDL.Principal,
    displayName: IDL.Text,
    email: IDL.Text,
    createdAt: IDL.Int,
  });
  const UserRole = IDL.Variant({
    admin: IDL.Null,
    user: IDL.Null,
    guest: IDL.Null,
  });
  const _CaffeineStorageRefillInformation = IDL.Record({
    proposed_top_up_amount: IDL.Opt(IDL.Nat),
  });
  const _CaffeineStorageRefillResult = IDL.Record({
    success: IDL.Opt(IDL.Bool),
    topped_up_amount: IDL.Opt(IDL.Nat),
  });
  const _CaffeineStorageCreateCertificateResult = IDL.Record({
    blob_hash: IDL.Text,
    method: IDL.Text,
  });
  return IDL.Service({
    _caffeineStorageBlobIsLive: IDL.Func([IDL.Vec(IDL.Nat8)], [IDL.Bool], ['query']),
    _caffeineStorageBlobsToDelete: IDL.Func([], [IDL.Vec(IDL.Vec(IDL.Nat8))], ['query']),
    _caffeineStorageConfirmBlobDeletion: IDL.Func([IDL.Vec(IDL.Vec(IDL.Nat8))], [], []),
    _caffeineStorageCreateCertificate: IDL.Func([IDL.Text], [_CaffeineStorageCreateCertificateResult], []),
    _caffeineStorageRefillCashier: IDL.Func([IDL.Opt(_CaffeineStorageRefillInformation)], [_CaffeineStorageRefillResult], []),
    _caffeineStorageUpdateGatewayPrincipals: IDL.Func([], [], []),
    _initializeAccessControlWithSecret: IDL.Func([IDL.Text], [], []),
    addReview: IDL.Func([IDL.Nat, IDL.Nat, IDL.Text], [IDL.Nat], []),
    assignCallerUserRole: IDL.Func([IDL.Principal, UserRole], [], []),
    cancelOrder: IDL.Func([IDL.Nat], [IDL.Bool], []),
    createProduct: IDL.Func([IDL.Text, IDL.Text, IDL.Nat, IDL.Text, IDL.Text, IDL.Nat, IDL.Bool], [IDL.Nat], []),
    deleteProduct: IDL.Func([IDL.Nat], [IDL.Bool], []),
    getAllOrders: IDL.Func([], [IDL.Vec(Order)], ['query']),
    getAllUsers: IDL.Func([], [IDL.Vec(UserProfile)], ['query']),
    getCallerUserRole: IDL.Func([], [UserRole], ['query']),
    getFeaturedProducts: IDL.Func([], [IDL.Vec(Product)], ['query']),
    getMyOrders: IDL.Func([], [IDL.Vec(Order)], ['query']),
    getMyProfile: IDL.Func([], [IDL.Opt(UserProfile)], ['query']),
    getNewsletterSubscribers: IDL.Func([], [IDL.Vec(IDL.Text)], ['query']),
    getProduct: IDL.Func([IDL.Nat], [IDL.Opt(Product)], ['query']),
    getProductReviews: IDL.Func([IDL.Nat], [IDL.Vec(Review)], ['query']),
    getProducts: IDL.Func([], [IDL.Vec(Product)], ['query']),
    getProductsByCategory: IDL.Func([IDL.Text], [IDL.Vec(Product)], ['query']),
    isCallerAdmin: IDL.Func([], [IDL.Bool], ['query']),
    placeOrder: IDL.Func([IDL.Vec(OrderItem), ShippingAddress], [IDL.Nat], []),
    registerUser: IDL.Func([IDL.Text, IDL.Text], [], []),
    searchProducts: IDL.Func([IDL.Text], [IDL.Vec(Product)], ['query']),
    subscribeNewsletter: IDL.Func([IDL.Text], [], []),
    updateOrderStatus: IDL.Func([IDL.Nat, IDL.Text], [IDL.Bool], []),
    updateProduct: IDL.Func([IDL.Nat, IDL.Text, IDL.Text, IDL.Nat, IDL.Text, IDL.Text, IDL.Nat, IDL.Bool], [IDL.Bool], []),
  });
};
export const idlService = null;
export const idlInitArgs = [];
export const init = ({ IDL }) => [];
