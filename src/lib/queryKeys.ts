export const queryKeys = {
products: (limit: number) => ["products", { limit }] as const,
};