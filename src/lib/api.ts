import { z } from "zod";
import type { Product } from "./types";


const API_URL = "https://dummyjson.com";


const zProduct = z.object({
id: z.number(),
title: z.string(),
price: z.number(),
category: z.string(),
rating: z.number(),
});


const zProductsResponse = z.object({
products: z.array(
z.object({
id: z.number(),
title: z.string(),
price: z.number(),
category: z.string(),
rating: z.number(),
})
),
total: z.number(),
skip: z.number(),
limit: z.number(),
});


export async function fetchProducts(limit = 50): Promise<Product[]> {
const res = await fetch(`${API_URL}/products?limit=${limit}`);
if (!res.ok) throw new Error(`Failed to fetch products: ${res.status}`);
const json = await res.json();
const parsed = zProductsResponse.parse(json);
// validate each product to be safe (already constrained above, but explicit):
return parsed.products.map((p) => zProduct.parse(p));
}