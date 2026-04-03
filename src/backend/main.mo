import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinBlobStorage "blob-storage/Mixin";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

actor {
  // ===== MIXINS =====
  stable let accessControlState : AccessControl.AccessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinBlobStorage();

  // ===== TYPES =====

  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    imageUrl : Text;
    category : Text;
    inventoryCount : Nat;
    isFeatured : Bool;
    createdAt : Int;
  };

  type OrderItem = {
    productId : Nat;
    quantity : Nat;
    priceAtPurchase : Nat;
  };

  type ShippingAddress = {
    name : Text;
    email : Text;
    phone : Text;
    address : Text;
    city : Text;
    country : Text;
  };

  type Order = {
    id : Nat;
    userId : Principal;
    items : [OrderItem];
    totalAmount : Nat;
    status : Text;
    shipping : ShippingAddress;
    createdAt : Int;
  };

  type Review = {
    id : Nat;
    productId : Nat;
    userId : Principal;
    rating : Nat;
    comment : Text;
    createdAt : Int;
  };

  type UserProfile = {
    principal : Principal;
    displayName : Text;
    email : Text;
    createdAt : Int;
  };

  // ===== STATE =====

  stable var nextProductId : Nat = 1;
  let products : Map.Map<Nat, Product> = Map.empty<Nat, Product>();

  stable var nextOrderId : Nat = 1;
  let orders : Map.Map<Nat, Order> = Map.empty<Nat, Order>();

  stable var nextReviewId : Nat = 1;
  let reviews : Map.Map<Nat, Review> = Map.empty<Nat, Review>();

  let newsletterEmails : Map.Map<Text, Bool> = Map.empty<Text, Bool>();

  let userProfiles : Map.Map<Principal, UserProfile> = Map.empty<Principal, UserProfile>();

  stable var seeded : Bool = false;

  // ===== SEED DATA =====

  func addSampleProduct(name : Text, desc : Text, price : Nat, imgUrl : Text, cat : Text, featured : Bool) {
    let id = nextProductId;
    nextProductId += 1;
    products.add(id, { id; name; description = desc; price; imageUrl = imgUrl; category = cat; inventoryCount = 50; isFeatured = featured; createdAt = Time.now() });
  };

  if (not seeded) {
    seeded := true;
    addSampleProduct("Luxury Silk Scarf", "Premium 100% silk scarf with elegant patterns. Perfect for gifting or personal use.", 4999, "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600", "Fashion", true);
    addSampleProduct("Wireless Noise-Cancelling Headphones", "Experience crystal-clear audio with industry-leading noise cancellation technology.", 19999, "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600", "Electronics", true);
    addSampleProduct("Leather Minimalist Wallet", "Slim genuine leather wallet with RFID blocking and 6 card slots.", 3499, "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600", "Accessories", true);
    addSampleProduct("Premium Gift Hamper", "Curated luxury gift set with artisan chocolates, candles, and skincare essentials.", 7999, "https://images.unsplash.com/photo-1543362906-acfc16c67564?w=600", "Gifts", true);
    addSampleProduct("Smart Watch Pro", "Feature-rich smartwatch with health monitoring, GPS, and 5-day battery life.", 24999, "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600", "Electronics", false);
    addSampleProduct("Designer Sunglasses", "UV400 protection polarized lenses in a classic tortoiseshell acetate frame.", 8999, "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600", "Accessories", false);
    addSampleProduct("Classic Perfume Gift Set", "A trio of exclusive fragrances in elegant bottles - the ultimate gift.", 12999, "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600", "Gifts", false);
    addSampleProduct("Premium Knit Sweater", "Merino wool blend crew-neck sweater in a contemporary relaxed fit.", 6499, "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600", "Fashion", false);
  };

  // ===== PRODUCT QUERIES =====

  public query func getProducts() : async [Product] {
    products.values().toArray();
  };

  public query func getFeaturedProducts() : async [Product] {
    products.values().toArray().filter(func(p : Product) : Bool { p.isFeatured });
  };

  public query func getProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().filter(func(p : Product) : Bool { p.category == category });
  };

  public query func getProduct(id : Nat) : async ?Product {
    products.get(id);
  };

  public query func searchProducts(searchQuery : Text) : async [Product] {
    let q = searchQuery.toLower();
    products.values().toArray().filter(func(p : Product) : Bool {
      p.name.toLower().contains(#text q) or p.category.toLower().contains(#text q)
    });
  };

  // ===== PRODUCT MANAGEMENT (ADMIN) =====

  public shared ({ caller }) func createProduct(
    name : Text,
    description : Text,
    price : Nat,
    imageUrl : Text,
    category : Text,
    inventoryCount : Nat,
    isFeatured : Bool
  ) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Admin only");
    let id = nextProductId;
    nextProductId += 1;
    products.add(id, { id; name; description; price; imageUrl; category; inventoryCount; isFeatured; createdAt = Time.now() });
    id;
  };

  public shared ({ caller }) func updateProduct(
    id : Nat,
    name : Text,
    description : Text,
    price : Nat,
    imageUrl : Text,
    category : Text,
    inventoryCount : Nat,
    isFeatured : Bool
  ) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Admin only");
    switch (products.get(id)) {
      case (null) { false };
      case (?p) {
        products.add(id, { id; name; description; price; imageUrl; category; inventoryCount; isFeatured; createdAt = p.createdAt });
        true;
      };
    };
  };

  public shared ({ caller }) func deleteProduct(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Admin only");
    switch (products.get(id)) {
      case (null) { false };
      case (?_) { products.remove(id); true };
    };
  };

  // ===== USER PROFILE =====

  public shared ({ caller }) func registerUser(displayName : Text, email : Text) : async () {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    userProfiles.add(caller, { principal = caller; displayName; email; createdAt = Time.now() });
  };

  public query ({ caller }) func getMyProfile() : async ?UserProfile {
    userProfiles.get(caller);
  };

  public query ({ caller }) func getAllUsers() : async [UserProfile] {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Admin only");
    userProfiles.values().toArray();
  };

  // ===== ORDERS =====

  public shared ({ caller }) func placeOrder(items : [OrderItem], shipping : ShippingAddress) : async Nat {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    if (items.size() == 0) Runtime.trap("No items");
    var total : Nat = 0;
    for (item in items.vals()) {
      switch (products.get(item.productId)) {
        case (null) { Runtime.trap("Product not found") };
        case (?p) {
          if (p.inventoryCount < item.quantity) Runtime.trap("Insufficient inventory: " # p.name);
          total += item.priceAtPurchase * item.quantity;
          products.add(p.id, { id = p.id; name = p.name; description = p.description; price = p.price; imageUrl = p.imageUrl; category = p.category; inventoryCount = p.inventoryCount - item.quantity; isFeatured = p.isFeatured; createdAt = p.createdAt });
        };
      };
    };
    let id = nextOrderId;
    nextOrderId += 1;
    orders.add(id, { id; userId = caller; items; totalAmount = total; status = "Pending"; shipping; createdAt = Time.now() });
    id;
  };

  public query ({ caller }) func getMyOrders() : async [Order] {
    if (caller.isAnonymous()) return [];
    orders.values().toArray().filter(func(o : Order) : Bool { o.userId == caller });
  };

  public query ({ caller }) func getAllOrders() : async [Order] {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Admin only");
    orders.values().toArray();
  };

  public shared ({ caller }) func updateOrderStatus(orderId : Nat, status : Text) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Admin only");
    switch (orders.get(orderId)) {
      case (null) { false };
      case (?o) {
        orders.add(orderId, { id = o.id; userId = o.userId; items = o.items; totalAmount = o.totalAmount; status; shipping = o.shipping; createdAt = o.createdAt });
        true;
      };
    };
  };

  public shared ({ caller }) func cancelOrder(orderId : Nat) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    switch (orders.get(orderId)) {
      case (null) { false };
      case (?o) {
        if (o.userId != caller and not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Unauthorized");
        if (o.status != "Pending") Runtime.trap("Can only cancel Pending orders");
        orders.add(orderId, { id = o.id; userId = o.userId; items = o.items; totalAmount = o.totalAmount; status = "Cancelled"; shipping = o.shipping; createdAt = o.createdAt });
        true;
      };
    };
  };

  // ===== REVIEWS =====

  public shared ({ caller }) func addReview(productId : Nat, rating : Nat, comment : Text) : async Nat {
    if (caller.isAnonymous()) Runtime.trap("Must be authenticated");
    if (rating < 1 or rating > 5) Runtime.trap("Rating must be 1-5");
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?_) {};
    };
    let id = nextReviewId;
    nextReviewId += 1;
    reviews.add(id, { id; productId; userId = caller; rating; comment; createdAt = Time.now() });
    id;
  };

  public query func getProductReviews(productId : Nat) : async [Review] {
    reviews.values().toArray().filter(func(r : Review) : Bool { r.productId == productId });
  };

  // ===== NEWSLETTER =====

  public shared func subscribeNewsletter(email : Text) : async () {
    if (email.size() == 0) Runtime.trap("Email required");
    newsletterEmails.add(email, true);
  };

  public query ({ caller }) func getNewsletterSubscribers() : async [Text] {
    if (not AccessControl.isAdmin(accessControlState, caller)) Runtime.trap("Admin only");
    newsletterEmails.keys().toArray();
  };
};
