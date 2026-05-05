"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10 lg:flex-row">
      <section className="flex w-full flex-1 flex-col gap-4">
        <h1 className="text-2xl font-semibold text-slate-900">Your Cart</h1>

        {items.length === 0 ? (
          <div className="rounded-2xl bg-white p-6 text-center text-slate-500 shadow-md">
            Your cart is empty.
            <div className="mt-3">
              <Link href="/" className="text-sm font-semibold text-blue-700">
                Browse products
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-md sm:flex-row sm:items-center"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-slate-50">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-16 w-16 object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1">
                  <p className="text-sm font-semibold text-slate-800">
                    {item.title}
                  </p>
                  <p className="text-sm text-slate-600">
                    ${item.price} each
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="h-8 w-8 rounded-lg border border-slate-200 text-sm"
                  >
                    -
                  </button>
                  <span className="min-w-[2rem] text-center text-sm font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="h-8 w-8 rounded-lg border border-slate-200 text-sm"
                  >
                    +
                  </button>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-sm font-semibold text-slate-900">
                    ${item.price * item.quantity}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="text-xs font-semibold text-red-500"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <aside className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-lg">
        <h2 className="text-lg font-semibold text-slate-900">Summary</h2>
        <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
          <span>Subtotal</span>
          <span className="font-semibold text-slate-900">
            ${subtotal.toFixed(2)}
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
          <span>Shipping</span>
          <span className="font-semibold text-slate-900">$0.00</span>
        </div>
        <div className="mt-4 border-t border-slate-200 pt-4 text-sm">
          <div className="flex items-center justify-between font-semibold text-slate-900">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
        </div>
        <button
          type="button"
          className="mt-6 w-full rounded-lg bg-blue-700 px-4 py-3 text-sm font-semibold text-white"
        >
          Checkout
        </button>
      </aside>
    </div>
  );
}
