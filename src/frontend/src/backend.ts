/* eslint-disable */
// @ts-nocheck
import { Actor, HttpAgent, type HttpAgentOptions, type ActorConfig, type Agent, type ActorSubclass } from "@icp-sdk/core/agent";
import type { Principal } from "@icp-sdk/core/principal";
import { idlFactory, type _SERVICE } from "./declarations/backend.did";
import type { Product, Order, OrderItem, ShippingAddress, Review, UserProfile, UserRole } from "./declarations/backend.did.d";

export type { Product, Order, OrderItem, ShippingAddress, Review, UserProfile, UserRole };

export interface Some<T> { __kind__: "Some"; value: T; }
export interface None { __kind__: "None"; }
export type Option<T> = Some<T> | None;

function some<T>(value: T): Some<T> { return { __kind__: "Some", value }; }
function none(): None { return { __kind__: "None" }; }
export function isNone<T>(option: Option<T>): option is None { return option.__kind__ === "None"; }
export function isSome<T>(option: Option<T>): option is Some<T> { return option.__kind__ === "Some"; }
export function unwrap<T>(option: Option<T>): T {
  if (isNone(option)) throw new Error("unwrap: none");
  return option.value;
}

function toOption<T>(arr: [] | [T]): Option<T> {
  return arr.length === 0 ? none() : some(arr[0]);
}

export class ExternalBlob {
  _blob?: Uint8Array<ArrayBuffer> | null;
  directURL: string;
  onProgress?: (percentage: number) => void = undefined;
  private constructor(directURL: string, blob: Uint8Array<ArrayBuffer> | null) {
    if (blob) this._blob = blob;
    this.directURL = directURL;
  }
  static fromURL(url: string): ExternalBlob { return new ExternalBlob(url, null); }
  static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob {
    const url = URL.createObjectURL(new Blob([new Uint8Array(blob)], { type: 'application/octet-stream' }));
    return new ExternalBlob(url, blob);
  }
  public async getBytes(): Promise<Uint8Array<ArrayBuffer>> {
    if (this._blob) return this._blob;
    const response = await fetch(this.directURL);
    const blob = await response.blob();
    this._blob = new Uint8Array(await blob.arrayBuffer());
    return this._blob;
  }
  public getDirectURL(): string { return this.directURL; }
  public withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob {
    this.onProgress = onProgress;
    return this;
  }
}

export interface backendInterface {
  _initializeAccessControlWithSecret(userSecret: string): Promise<void>;
  getCallerUserRole(): Promise<UserRole>;
  isCallerAdmin(): Promise<boolean>;
  assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
  getProducts(): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  getProductsByCategory(category: string): Promise<Product[]>;
  getProduct(id: bigint): Promise<Option<Product>>;
  searchProducts(searchQuery: string): Promise<Product[]>;
  createProduct(name: string, description: string, price: bigint, imageUrl: string, category: string, inventoryCount: bigint, isFeatured: boolean): Promise<bigint>;
  updateProduct(id: bigint, name: string, description: string, price: bigint, imageUrl: string, category: string, inventoryCount: bigint, isFeatured: boolean): Promise<boolean>;
  deleteProduct(id: bigint): Promise<boolean>;
  registerUser(displayName: string, email: string): Promise<void>;
  getMyProfile(): Promise<Option<UserProfile>>;
  getAllUsers(): Promise<UserProfile[]>;
  placeOrder(items: OrderItem[], shipping: ShippingAddress): Promise<bigint>;
  getMyOrders(): Promise<Order[]>;
  getAllOrders(): Promise<Order[]>;
  updateOrderStatus(orderId: bigint, status: string): Promise<boolean>;
  cancelOrder(orderId: bigint): Promise<boolean>;
  addReview(productId: bigint, rating: bigint, comment: string): Promise<bigint>;
  getProductReviews(productId: bigint): Promise<Review[]>;
  subscribeNewsletter(email: string): Promise<void>;
  getNewsletterSubscribers(): Promise<string[]>;
}

export class Backend implements backendInterface {
  constructor(
    private actor: ActorSubclass<_SERVICE>,
    private _uploadFile: (file: ExternalBlob) => Promise<Uint8Array>,
    private _downloadFile: (file: Uint8Array) => Promise<ExternalBlob>,
    private processError?: (error: unknown) => never
  ) {}

  private async call<T>(fn: () => Promise<T>): Promise<T> {
    try { return await fn(); }
    catch (e) { if (this.processError) this.processError(e); throw e; }
  }

  async _initializeAccessControlWithSecret(userSecret: string) { return this.call(() => this.actor._initializeAccessControlWithSecret(userSecret)); }
  async getCallerUserRole() { return this.call(() => this.actor.getCallerUserRole()); }
  async isCallerAdmin() { return this.call(() => this.actor.isCallerAdmin()); }
  async assignCallerUserRole(user: Principal, role: UserRole) { return this.call(() => this.actor.assignCallerUserRole(user, role)); }
  async getProducts() { return this.call(() => this.actor.getProducts()); }
  async getFeaturedProducts() { return this.call(() => this.actor.getFeaturedProducts()); }
  async getProductsByCategory(category: string) { return this.call(() => this.actor.getProductsByCategory(category)); }
  async getProduct(id: bigint): Promise<Option<Product>> {
    return this.call(async () => { const r = await this.actor.getProduct(id); return toOption(r); });
  }
  async searchProducts(searchQuery: string) { return this.call(() => this.actor.searchProducts(searchQuery)); }
  async createProduct(name: string, description: string, price: bigint, imageUrl: string, category: string, inventoryCount: bigint, isFeatured: boolean) {
    return this.call(() => this.actor.createProduct(name, description, price, imageUrl, category, inventoryCount, isFeatured));
  }
  async updateProduct(id: bigint, name: string, description: string, price: bigint, imageUrl: string, category: string, inventoryCount: bigint, isFeatured: boolean) {
    return this.call(() => this.actor.updateProduct(id, name, description, price, imageUrl, category, inventoryCount, isFeatured));
  }
  async deleteProduct(id: bigint) { return this.call(() => this.actor.deleteProduct(id)); }
  async registerUser(displayName: string, email: string) { return this.call(() => this.actor.registerUser(displayName, email)); }
  async getMyProfile(): Promise<Option<UserProfile>> {
    return this.call(async () => { const r = await this.actor.getMyProfile(); return toOption(r); });
  }
  async getAllUsers() { return this.call(() => this.actor.getAllUsers()); }
  async placeOrder(items: OrderItem[], shipping: ShippingAddress) { return this.call(() => this.actor.placeOrder(items, shipping)); }
  async getMyOrders() { return this.call(() => this.actor.getMyOrders()); }
  async getAllOrders() { return this.call(() => this.actor.getAllOrders()); }
  async updateOrderStatus(orderId: bigint, status: string) { return this.call(() => this.actor.updateOrderStatus(orderId, status)); }
  async cancelOrder(orderId: bigint) { return this.call(() => this.actor.cancelOrder(orderId)); }
  async addReview(productId: bigint, rating: bigint, comment: string) { return this.call(() => this.actor.addReview(productId, rating, comment)); }
  async getProductReviews(productId: bigint) { return this.call(() => this.actor.getProductReviews(productId)); }
  async subscribeNewsletter(email: string) { return this.call(() => this.actor.subscribeNewsletter(email)); }
  async getNewsletterSubscribers() { return this.call(() => this.actor.getNewsletterSubscribers()); }
}

export interface CreateActorOptions {
  agent?: Agent;
  agentOptions?: HttpAgentOptions;
  actorOptions?: ActorConfig;
  processError?: (error: unknown) => never;
}

export function createActor(
  canisterId: string,
  _uploadFile: (file: ExternalBlob) => Promise<Uint8Array>,
  _downloadFile: (file: Uint8Array) => Promise<ExternalBlob>,
  options: CreateActorOptions = {}
): Backend {
  const agent = options.agent || HttpAgent.createSync({ ...options.agentOptions });
  if (options.agent && options.agentOptions) {
    console.warn("Detected both agent and agentOptions passed to createActor. Ignoring agentOptions and proceeding with the provided agent.");
  }
  const actor = Actor.createActor<_SERVICE>(idlFactory, {
    agent,
    canisterId,
    ...options.actorOptions,
  });
  return new Backend(actor, _uploadFile, _downloadFile, options.processError);
}
