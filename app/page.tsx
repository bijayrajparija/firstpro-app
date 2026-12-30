import { Suspense } from "react";
import Link from "next/link";
import ProductGrid from "@/components/products/ProductGrid";
import ProductGridSkeleton from "@/components/products/ProductGridSkeleton";

export default function Home() {
  return (
    <main className="flex-1 bg-background px-6 py-16 font-sans text-foreground sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Store Products
            </h1>
            <p className="mt-2 text-sm text-foreground/65">
              Browse our latest catalog items.
            </p>
          </div>

          <Link
            href="/products/new"
            className="inline-flex items-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
          >
            + Register Product
          </Link>
        </header>

        <Suspense fallback={<ProductGridSkeleton count={5} />}>
          <ProductGrid limit={5} />
        </Suspense>
      </div>
    </main>
  );
}
