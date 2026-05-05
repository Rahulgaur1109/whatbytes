"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import RatingStars from "@/components/RatingStars";
import { useCart } from "@/context/CartContext";
import { products } from "@/lib/products";

export default function ProductDetail() {
  const params = useParams<{ id: string }>();
  const product = products.find((item) => item.id === params.id);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-4 px-6 py-16 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">
          Product not found
        </h1>
        <p className="text-sm text-slate-600">
          Try returning to the product listing and selecting another item.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10 lg:flex-row">
      <div className="flex flex-1 items-center justify-center rounded-3xl bg-white p-6 shadow-lg">
        <img
          src={product.image}
          alt={product.title}
          className="h-80 w-80 object-contain"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 rounded-3xl bg-white p-8 shadow-lg">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">
            {product.title}
          </h1>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            ${product.price}
          </p>
        </div>

        <RatingStars rating={product.rating} />
        <p className="text-sm text-slate-600">{product.description}</p>
        <p className="text-sm font-semibold text-slate-800">Category</p>
        <p className="text-sm text-slate-600">{product.category}</p>

        <div className="mt-4 flex items-center gap-4">
          <span className="text-sm font-semibold text-slate-800">
            Quantity
          </span>
          <div className="flex items-center rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              className="px-3 py-2 text-sm"
            >
              -
            </button>
            <span className="px-4 text-sm font-semibold">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((prev) => prev + 1)}
              className="px-3 py-2 text-sm"
            >
              +
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => addItem(product, quantity)}
          className="mt-4 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white"
        >
          Add to Cart
        </button>

        <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
          Reviews section coming soon.
        </div>
      </div>
    </div>
  );
}
