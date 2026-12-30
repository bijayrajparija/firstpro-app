import { io } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductDetailTabs from "@/components/products/ProductDetailTabs";
import { isFirebaseConfigured } from "@/lib/firebase/config";
import { getProductById } from "@/services/productService";
import type { Product } from "@/types/product";

interface ProductDetailProps {
  id: string;
}

function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(amount);
}

async function loadProduct(id: string): Promise<{
  product: Product | null;
  hasError: boolean;
}> {
  await io();

  if (!isFirebaseConfigured()) {
    return { product: null, hasError: true };
  }

  try {
    const product = await getProductById(id);
    return { product, hasError: false };
  } catch {
    return { product: null, hasError: true };
  }
}

export default async function ProductDetail({ id }: ProductDetailProps) {
  const { product, hasError } = await loadProduct(id);

  if (hasError) {
    return (
      <div className="mx-auto max-w-3xl rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-8 text-center">
        <p className="text-base font-medium text-foreground">
          Unable to load this product from Firestore.
        </p>
        <p className="mt-1 text-sm text-foreground/65">
          Check your Firebase configuration and try again.
        </p>
        <Link
          href="/"
          className="mt-5 inline-flex rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs text-foreground/60"
      >
        <Link href="/" className="transition-colors hover:text-foreground">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span>{product.category}</span>
        <span aria-hidden="true">/</span>
        <span className="max-w-xs truncate font-medium text-foreground">
          {product.title}
        </span>
      </nav>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Left column: Product visual & service strip */}
        <div className="space-y-4 lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-foreground/10 bg-gradient-to-br from-indigo-500/10 via-sky-500/10 to-emerald-500/10 p-10 shadow-sm">
            <Image
              src="/globe.svg"
              alt={product.title}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-contain p-14"
            />
          </div>

          <div className="grid grid-cols-3 gap-3 rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-4 text-center">
            <div>
              <p className="text-xs font-semibold text-foreground">
                7 Days Replacement
              </p>
              <p className="mt-0.5 text-[11px] text-foreground/60">
                Hassle-free returns
              </p>
            </div>
            <div className="border-x border-foreground/10 px-2">
              <p className="text-xs font-semibold text-foreground">
                Free Delivery
              </p>
              <p className="mt-0.5 text-[11px] text-foreground/60">
                Fast standard shipping
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">
                24x7 Support
              </p>
              <p className="mt-0.5 text-[11px] text-foreground/60">
                Dedicated customer care
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Product info & CRUD controls */}
        <div className="space-y-6 lg:sticky lg:top-8 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {product.category}
            </p>
            <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {product.title}
            </h1>

            <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-foreground/10 bg-foreground/[0.03] px-2.5 py-1 text-xs">
              <span
                className={
                  product.stock_quantity > 0
                    ? "font-semibold text-emerald-600 dark:text-emerald-400"
                    : "font-semibold text-rose-600 dark:text-rose-400"
                }
              >
                {product.stock_quantity > 0
                  ? `In Stock (${product.stock_quantity})`
                  : "Out of Stock"}
              </span>
              <span className="text-foreground/30">|</span>
              <span className="font-mono text-[11px] text-foreground/60">
                {product.product_id.slice(0, 8)}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-5">
            <span className="text-3xl font-bold tracking-tight text-foreground">
              {formatInr(product.price)}
            </span>
            <p className="mt-1 text-xs text-foreground/60">
              Inclusive of all taxes
            </p>
          </div>

          <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-5">
            <h2 className="text-base font-semibold text-foreground">
              Product highlights
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-foreground/80">
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                <span>Category: {product.category}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                <span>
                  Compatible Bikes:{" "}
                  {product.compatible_bikes ?? "Universal / Not specified"}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                <span>Stock Quantity: {product.stock_quantity} units</span>
              </li>
            </ul>
          </div>

          <ProductDetailTabs product={product} />
        </div>
      </div>
    </div>
  );
}
