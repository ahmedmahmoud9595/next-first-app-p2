import { getProducts } from "@/services/productService";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

export default async function ProductsPage() {
  const data = await getProducts();
  const products = data.products;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-xl font-bold flex justify-between items-center">
        <h1>Products</h1>

        <Link href="/products/create">Create</Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
