import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { OrderItem, ShippingAddress } from "../backend.d";
import { useActor } from "./useActor";

export function useProducts() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["products"],
    queryFn: () => actor?.getProducts() ?? Promise.resolve([]),
    enabled: !!actor && !isFetching,
  });
}

export function useFeaturedProducts() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["featuredProducts"],
    queryFn: () => actor?.getFeaturedProducts() ?? Promise.resolve([]),
    enabled: !!actor && !isFetching,
  });
}

export function useProductsByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["productsByCategory", category],
    queryFn: () =>
      actor?.getProductsByCategory(category) ?? Promise.resolve([]),
    enabled: !!actor && !isFetching && !!category,
  });
}

export function useProduct(id: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["product", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      const result = await actor.getProduct(id);
      if (result.__kind__ === "None") return null;
      return result.value;
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useSearchProducts(query: string) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["searchProducts", query],
    queryFn: () =>
      query
        ? (actor?.searchProducts(query) ?? Promise.resolve([]))
        : Promise.resolve([]),
    enabled: !!actor && !isFetching && query.length > 0,
  });
}

export function useProductReviews(productId: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["reviews", productId?.toString()],
    queryFn: () =>
      productId
        ? (actor?.getProductReviews(productId) ?? Promise.resolve([]))
        : Promise.resolve([]),
    enabled: !!actor && !isFetching && productId !== null,
  });
}

export function useMyProfile() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["myProfile"],
    queryFn: async () => {
      if (!actor) return null;
      const result = await actor.getMyProfile();
      if (result.__kind__ === "None") return null;
      return result.value;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyOrders() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["myOrders"],
    queryFn: () => actor?.getMyOrders() ?? Promise.resolve([]),
    enabled: !!actor && !isFetching,
  });
}

export function useAllOrders() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["allOrders"],
    queryFn: () => actor?.getAllOrders() ?? Promise.resolve([]),
    enabled: !!actor && !isFetching,
  });
}

export function useAllUsers() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["allUsers"],
    queryFn: () => actor?.getAllUsers() ?? Promise.resolve([]),
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["isAdmin"],
    queryFn: () => actor?.isCallerAdmin() ?? Promise.resolve(false),
    enabled: !!actor && !isFetching,
  });
}

export function useNewsletterSubscribers() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["newsletterSubscribers"],
    queryFn: () => actor?.getNewsletterSubscribers() ?? Promise.resolve([]),
    enabled: !!actor && !isFetching,
  });
}

export function usePlaceOrder() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      items,
      shipping,
    }: {
      items: OrderItem[];
      shipping: ShippingAddress;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.placeOrder(items, shipping);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["myOrders"] }),
  });
}

export function useCancelOrder() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (orderId: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.cancelOrder(orderId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["myOrders"] }),
  });
}

export function useAddReview() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      productId,
      rating,
      comment,
    }: {
      productId: bigint;
      rating: bigint;
      comment: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addReview(productId, rating, comment);
    },
    onSuccess: (_data, variables) =>
      qc.invalidateQueries({
        queryKey: ["reviews", variables.productId.toString()],
      }),
  });
}

export function useSubscribeNewsletter() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: (email: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.subscribeNewsletter(email);
    },
  });
}

export function useRegisterUser() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      displayName,
      email,
    }: {
      displayName: string;
      email: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.registerUser(displayName, email);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["myProfile"] }),
  });
}

export function useCreateProduct() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      name: string;
      description: string;
      price: bigint;
      imageUrl: string;
      category: string;
      inventoryCount: bigint;
      isFeatured: boolean;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createProduct(
        data.name,
        data.description,
        data.price,
        data.imageUrl,
        data.category,
        data.inventoryCount,
        data.isFeatured,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useUpdateProduct() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      id: bigint;
      name: string;
      description: string;
      price: bigint;
      imageUrl: string;
      category: string;
      inventoryCount: bigint;
      isFeatured: boolean;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateProduct(
        data.id,
        data.name,
        data.description,
        data.price,
        data.imageUrl,
        data.category,
        data.inventoryCount,
        data.isFeatured,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["products"] });
      qc.invalidateQueries({ queryKey: ["featuredProducts"] });
    },
  });
}

export function useDeleteProduct() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteProduct(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["products"] });
      qc.invalidateQueries({ queryKey: ["featuredProducts"] });
    },
  });
}

export function useUpdateOrderStatus() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ orderId, status }: { orderId: bigint; status: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateOrderStatus(orderId, status);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["allOrders"] }),
  });
}
