"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { Product } from "@/lib/types";

export const columns: ColumnDef<Product>[] = [
  { accessorKey: "id", header: "ID" },
  {
    accessorKey: "title",
    header: "Title",
  },
  {
    accessorKey: "category",
    header: "Category",
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ getValue }) => {
      const value = getValue<number>();
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(value);
    },
  },
  { accessorKey: "rating", header: "Rating" },
];
