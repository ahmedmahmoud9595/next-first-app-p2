"use client";

import { useRouter, useParams } from "next/navigation";
import { useState } from "react";
import { updateProduct } from "@/services/productService";

export default function EditProduct() {
  const router = useRouter();
  const params = useParams(); // ✅ replaces router.query
  const id = params.id;

  const [title, setTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await updateProduct(id, { title });

    router.push("/products");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Update title"
      />
      <button>Update</button>
    </form>
  );
}
