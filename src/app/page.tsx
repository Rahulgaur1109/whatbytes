import { Suspense } from "react";
import HomeClient from "@/components/HomeClient";

export default function Home() {
  return (
    <Suspense
      fallback={<div className="mx-auto w-full max-w-6xl px-6 py-8" />}
    >
      <HomeClient />
    </Suspense>
  );
}
