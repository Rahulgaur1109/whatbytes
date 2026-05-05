"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import RatingStars from "@/components/RatingStars";
import { useCart } from "@/context/CartContext";
import { brands, categories, products } from "@/lib/products";

const MAX_PRICE = 1000;

const normalizeFilter = (value: string | null, options: string[]) => {
  if (!value) {
    return "All";
  }
  const matched = options.find(
    (option) => option.toLowerCase() === value.toLowerCase()
  );
  return matched ?? "All";
};

export default function HomeClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addItem } = useCart();

  const [selectedCategory, setSelectedCategory] = useState(() =>
    normalizeFilter(searchParams.get("category"), categories)
  );
  const [selectedBrand, setSelectedBrand] = useState(() =>
    normalizeFilter(searchParams.get("brand"), brands)
  );
  const [priceMax, setPriceMax] = useState(() => {
    const price = searchParams.get("price");
    if (!price) {
      return MAX_PRICE;
    }
    const parts = price.split("-");
    const max = Number(parts[1] ?? MAX_PRICE);
    return Number.isNaN(max) ? MAX_PRICE : max;
  });

  useEffect(() => {
    setSelectedCategory(
      normalizeFilter(searchParams.get("category"), categories)
    );
    setSelectedBrand(normalizeFilter(searchParams.get("brand"), brands));
    const price = searchParams.get("price");
    if (!price) {
      setPriceMax(MAX_PRICE);
      return;
    }
    const parts = price.split("-");
    const max = Number(parts[1] ?? MAX_PRICE);
    setPriceMax(Number.isNaN(max) ? MAX_PRICE : max);
  }, [searchParams]);

  const updateParam = (key: string, value?: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "All") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    const next = params.toString();
    router.replace(next ? `/?${next}` : "/");
  };

  const filteredProducts = useMemo(() => {
    const search = (searchParams.get("search") ?? "").toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesBrand =
        selectedBrand === "All" || product.brand === selectedBrand;
      const matchesPrice = product.price <= priceMax;
      const matchesSearch = product.title.toLowerCase().includes(search);
      return matchesCategory && matchesBrand && matchesPrice && matchesSearch;
    });
  }, [priceMax, searchParams, selectedBrand, selectedCategory]);

  const featuredProduct = filteredProducts.find(
    (product) => product.id === "smartphone"
  );
  const gridProducts = filteredProducts.filter(
    (product) => product.id !== "smartphone"
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10 lg:flex-row">
      <aside className="flex w-full max-w-[260px] flex-col gap-6">
        <div className="rounded-2xl bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 p-6 text-white shadow-[0_14px_26px_rgba(15,23,42,0.2)]">
          <h2 className="text-base font-semibold">Filters</h2>
          <div className="mt-4">
            <p className="text-sm font-semibold">Category</p>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              {categories.map((category) => (
                <label
                  key={category}
                  className="flex items-center gap-2 text-white/90"
                >
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === category}
                    onChange={() => {
                      setSelectedCategory(category);
                      updateParam("category", category === "All" ? "" : category);
                    }}
                    className="accent-white"
                  />
                  {category}
                </label>
              ))}
            </div>
          </div>
          <div className="mt-6">
            <p className="text-sm font-semibold">Price</p>
            <input
              type="range"
              min={0}
              max={MAX_PRICE}
              value={priceMax}
              onChange={(event) => {
                const value = Number(event.target.value);
                setPriceMax(value);
                updateParam("price", `0-${value}`);
              }}
              className="mt-3 w-full accent-white"
            />
            <div className="mt-2 flex items-center justify-between text-xs text-white/80">
              <span>0</span>
              <span>{MAX_PRICE}</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-[0_8px_18px_rgba(15,23,42,0.12)]">
          <h2 className="text-base font-semibold text-slate-800">Caryroy</h2>
          <div className="mt-4 flex flex-col gap-2 text-sm text-slate-600">
            {brands.map((brand) => (
              <label key={brand} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="brand"
                  checked={selectedBrand === brand}
                  onChange={() => {
                    setSelectedBrand(brand);
                    updateParam("brand", brand === "All" ? "" : brand);
                  }}
                  className="accent-blue-600"
                />
                {brand}
              </label>
            ))}
          </div>
          <div className="mt-5 text-sm text-slate-600">
            <p className="font-semibold text-slate-800">Price</p>
            <input
              type="number"
              min={0}
              max={5000}
              value={priceMax}
              onChange={(event) => {
                const value = Number(event.target.value);
                setPriceMax(value);
                updateParam("price", `0-${value}`);
              }}
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </aside>

      <section className="flex w-full flex-1 flex-col">
        <h1 className="text-2xl font-semibold text-slate-800">
          <span className="border-b-2 border-blue-200 pb-1">Product Listing</span>
        </h1>

        {gridProducts.length === 0 && !featuredProduct ? (
          <div className="mt-10 rounded-2xl bg-white p-6 text-center text-slate-500 shadow-md">
            No products found. Try adjusting your filters.
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:grid-flow-row-dense">
            {gridProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {featuredProduct && (
              <div className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-[0_10px_24px_rgba(15,23,42,0.12)] sm:col-span-2 lg:row-span-2">
                <div className="flex flex-col gap-6 sm:flex-row">
                  <div className="flex h-64 flex-1 items-center justify-center overflow-hidden rounded-2xl bg-slate-50">
                    <img
                      src={featuredProduct.image}
                      alt={featuredProduct.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2">
                    <h2 className="text-xl font-semibold text-slate-900">
                      {featuredProduct.title}
                    </h2>
                    <p className="text-lg font-bold text-slate-900">
                      ${featuredProduct.price}
                    </p>
                    <RatingStars rating={featuredProduct.rating} />
                    <p className="text-sm text-slate-600">
                      Lorem ipsum dolor amet, consectetur euismod.
                    </p>
                    <p className="text-xs font-semibold text-slate-700">
                      Category
                    </p>
                    <p className="text-sm text-slate-600">
                      {featuredProduct.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => addItem(featuredProduct, 1)}
                      className="mt-auto w-full rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
