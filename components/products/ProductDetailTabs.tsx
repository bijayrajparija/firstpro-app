"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteProduct } from "@/services/productService";
import type { Product } from "@/types/product";

type DetailTab = "overview" | "specifications" | "compatibility";

interface ProductDetailTabsProps {
  product: Product;
}

const TABS: { id: DetailTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "specifications", label: "Specifications" },
  { id: "compatibility", label: "Compatibility" },
];

export default function ProductDetailTabs({ product }: ProductDetailTabsProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<DetailTab>("overview");
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  async function handleDelete() {
    setDeleteError(null);
    setIsDeleting(true);

    try {
      await deleteProduct(product.product_id);
      router.push("/");
      router.refresh();
    } catch {
      setDeleteError("Failed to delete product. Check Firestore permissions.");
      setIsDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-5">
        <h2 className="text-base font-semibold text-foreground">All details</h2>

        <div
          role="tablist"
          aria-label="Product details"
          className="mt-3 flex flex-wrap gap-2"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={
                  isActive
                    ? "rounded-lg bg-foreground px-3.5 py-1.5 text-xs font-medium text-background transition-colors"
                    : "rounded-lg border border-foreground/15 bg-background px-3.5 py-1.5 text-xs font-medium text-foreground/75 transition-colors hover:border-foreground/30 hover:text-foreground"
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 text-sm leading-relaxed text-foreground/75">
          {activeTab === "overview" && (
            <p>
              {product.title} — categorized under{" "}
              <span className="font-medium text-foreground">
                {product.category}
              </span>
              . Currently{" "}
              {product.stock_quantity > 0
                ? `${product.stock_quantity} units available in stock.`
                : "out of stock."}
            </p>
          )}

          {activeTab === "specifications" && (
            <dl className="grid grid-cols-2 gap-y-2.5 text-sm">
              <dt className="text-foreground/55">Product ID</dt>
              <dd className="truncate font-mono text-xs text-foreground">
                {product.product_id}
              </dd>
              <dt className="text-foreground/55">Category</dt>
              <dd className="font-medium text-foreground">
                {product.category}
              </dd>
              <dt className="text-foreground/55">Stock Quantity</dt>
              <dd className="font-medium text-foreground">
                {product.stock_quantity}
              </dd>
              <dt className="text-foreground/55">Created At</dt>
              <dd className="text-xs text-foreground">
                {new Date(product.created_at).toLocaleString()}
              </dd>
              <dt className="text-foreground/55">Updated At</dt>
              <dd className="text-xs text-foreground">
                {new Date(product.updated_at).toLocaleString()}
              </dd>
            </dl>
          )}

          {activeTab === "compatibility" && (
            <p>
              {product.compatible_bikes
                ? product.compatible_bikes
                : "No compatible bike models specified."}
            </p>
          )}
        </div>
      </div>

      {deleteError && (
        <p
          role="alert"
          className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-600 dark:text-rose-400"
        >
          {deleteError}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          disabled={product.stock_quantity === 0}
          className="flex-1 cursor-pointer rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {product.stock_quantity > 0 ? "Add to Cart" : "Out of Stock"}
        </button>

        <button
          type="button"
          onClick={handleDelete}
          disabled={isDeleting}
          className="cursor-pointer rounded-xl border border-rose-500/30 bg-rose-500/10 px-5 py-3.5 text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-60 dark:text-rose-400"
        >
          {isDeleting ? "Deleting..." : "Delete Product"}
        </button>
      </div>
    </div>
  );
}
