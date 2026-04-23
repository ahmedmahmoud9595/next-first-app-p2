"use client";

import { useState } from "react";
import { createProduct } from "@/services/productService";
import { useRouter } from "next/navigation";

export default function CreateProduct() {
  const router = useRouter();
  const [title, setTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createProduct({ title });
    router.push("/products");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input onChange={(e) => setTitle(e.target.value)} />
      <button>Create</button>
    </form>
  );
}
