"use client";

import Link from "next/link";
import type { Product } from "@/lib/products";
import RatingStars from "@/components/RatingStars";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-[0_6px_16px_rgba(15,23,42,0.12)]">
      <Link href={`/product/${product.id}`} className="block">
        <div className="flex h-32 items-center justify-center overflow-hidden rounded-xl bg-slate-50">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="mt-3 flex flex-col gap-1">
          <p className="text-sm font-semibold text-slate-800">
            {product.title}
          </p>
          <p className="text-sm font-bold text-slate-900">${product.price}</p>
        </div>
      </Link>

      <div className="flex items-center justify-between">
        <RatingStars rating={product.rating} />
        <button
          type="button"
          onClick={() => addItem(product, 1)}
          className="rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white shadow-sm"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
