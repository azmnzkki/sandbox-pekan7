"use client";


import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";


export function useProductsQuery(limit = 50) {
return useQuery({
queryKey: queryKeys.products(limit),
queryFn: () => fetchProducts(limit),
});
}