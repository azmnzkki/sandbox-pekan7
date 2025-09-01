import ProductTable from "@/features/products/components/ProductTable";

export default function Page() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">Products</h1>

      <ProductTable />
    </main>
  );
}
