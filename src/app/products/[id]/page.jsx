// app/products/[id]/page.jsx
import { getProductById } from "@/services/productService";
import Image from "next/image";

export default async function ProductDetails({ params }) {
  const { id } = await params;

  const product = await getProductById(id);

  if (!product) return <p>Loading...</p>;

  console.log(product.thumbnail);

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-sm">
      <div className="relative w-full h-60 mb-3">
        <Image
          src={product.thumbnail || "/placeholder.jpg"}
          alt={product.title || "product"}
          fill
          className="object-contain rounded-md"
        />
      </div>

      <h1 className="text-2xl font-bold">{product.title}</h1>
      <p>{product.description}</p>
      <p>${product.price}</p>
    </div>
  );
}
