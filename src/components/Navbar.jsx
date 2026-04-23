"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const linkClass = (path) =>
    pathname === path ? "text-brand font-bold" : "hover:text-brand transition";

  return (
    <nav className="bg-white border-b border-border px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12">
          <img src="/logo.png" alt="Logo" />
        </div>
        <h1 className="text-2xl font-bold text-dark">Online Store</h1>
      </div>

      <div className="flex items-center gap-6 text-sm">
        <Link href="/" className={linkClass("/")}>
          Home
        </Link>

        <Link href="/products" className={linkClass("/products")}>
          Products
        </Link>
      </div>
    </nav>
  );
}
