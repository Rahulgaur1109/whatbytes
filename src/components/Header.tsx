"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingCart } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { itemCount } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");

  const isHome = pathname === "/";

  useEffect(() => {
    const nextQuery = searchParams.get("search") ?? "";
    setQuery(nextQuery);
  }, [searchParams]);

  const handleSearchChange = (value: string) => {
    setQuery(value);
    if (!isHome) {
      return;
    }
    const params = new URLSearchParams(searchParams.toString());
    if (value.trim()) {
      params.set("search", value.trim());
    } else {
      params.delete("search");
    }
    const next = params.toString();
    router.replace(next ? `/?${next}` : "/");
  };

  return (
    <header className="w-full bg-[#0c4ba0] text-white shadow-[0_6px_18px_rgba(15,23,42,0.25)]">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-3">
        <Link href="/" className="flex items-center gap-3">
          <span className="text-xl font-semibold tracking-wide">Logo</span>
        </Link>

        <div className="relative flex w-full max-w-[380px] items-center">
          <Search className="absolute left-3 h-4 w-4 text-white/70" />
          <input
            type="text"
            value={query}
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Search for products..."
            disabled={!isHome}
            className="h-9 w-full rounded-full border border-white/25 bg-white/10 pl-9 pr-4 text-sm text-white placeholder:text-white/60 focus:border-white/60 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-lg bg-[#0b3d86] px-3 py-1.5 text-sm font-semibold shadow-sm"
          >
            <ShoppingCart className="h-4 w-4" />
            Cart
            <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[0.65rem] font-bold text-blue-900">
              {itemCount}
            </span>
          </Link>

          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white/15">
            <Image
              src="/assets/avatar.jpg"
              alt="Profile avatar"
              width={36}
              height={36}
              className="h-9 w-9 object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
