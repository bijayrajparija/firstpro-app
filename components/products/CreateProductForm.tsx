"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { createProduct } from "@/services/productService";
import type { Product } from "@/types/product";

const CATEGORIES = [
  "Full System Exhaust",
  "Slip-On",
  "Headers & Mid-Pipes",
  "Air Filters",
  "Accessories",
] as const;

export default function CreateProductForm() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [compatibleBikes, setCompatibleBikes] = useState("");
  const [price, setPrice] = useState("");
  const [stockQuantity, setStockQuantity] = useState("0");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdProduct, setCreatedProduct] = useState<Product | null>(null);

  const parsedPrice = Number(price);
  const previewPrice =
    Number.isFinite(parsedPrice) && parsedPrice > 0 ? parsedPrice : 0;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setCreatedProduct(null);

    if (!title.trim()) {
      setError("Please enter a product title.");
      return;
    }

    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setError("Please enter a valid selling price greater than 0.");
      return;
    }

    const parsedStock = Number(stockQuantity);
    if (!Number.isInteger(parsedStock) || parsedStock < 0) {
      setError("Stock quantity must be a non-negative whole number.");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await createProduct({
        title: title.trim(),
        category,
        compatible_bikes: compatibleBikes.trim() || null,
        price: parsedPrice,
        stock_quantity: parsedStock,
      });

      setCreatedProduct(result);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Failed to register product in Firestore.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setTitle("");
    setCategory(CATEGORIES[0]);
    setCompatibleBikes("");
    setPrice("");
    setStockQuantity("0");
    setError(null);
    setCreatedProduct(null);
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-6 sm:p-8 lg:col-span-7"
      >
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-600 dark:text-rose-400"
          >
            {error}
          </div>
        )}

        {createdProduct && (
          <div
            role="status"
            className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300"
          >
            <p className="font-semibold">
              Product saved to Firestore!
            </p>
            <p className="mt-1 font-mono text-xs opacity-90">
              product_id: {createdProduct.product_id}
            </p>
            <Link
              href={`/products/${createdProduct.product_id}`}
              className="mt-2 inline-block text-xs font-semibold underline"
            >
              View product page →
            </Link>
          </div>
        )}

        <div>
          <label
            htmlFor="product-title"
            className="block text-sm font-medium text-foreground"
          >
            Product Title
          </label>
          <input
            id="product-title"
            type="text"
            maxLength={255}
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Akrapovic Racing Line Titanium Exhaust"
            className="mt-1.5 w-full rounded-xl border border-foreground/15 bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-foreground/40 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="product-category"
              className="block text-sm font-medium text-foreground"
            >
              Category
            </label>
            <select
              id="product-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-foreground/15 bg-background px-4 py-2.5 text-sm text-foreground focus:border-blue-600 focus:outline-none"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="product-price"
              className="block text-sm font-medium text-foreground"
            >
              Price (INR)
            </label>
            <input
              id="product-price"
              type="number"
              step="0.01"
              min="0.01"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="14999.00"
              className="mt-1.5 w-full rounded-xl border border-foreground/15 bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-foreground/40 focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="product-stock"
            className="block text-sm font-medium text-foreground"
          >
            Stock Quantity
          </label>
          <input
            id="product-stock"
            type="number"
            min="0"
            step="1"
            value={stockQuantity}
            onChange={(e) => setStockQuantity(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-foreground/15 bg-background px-4 py-2.5 text-sm text-foreground focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="product-bikes"
            className="block text-sm font-medium text-foreground"
          >
            Compatible Bikes{" "}
            <span className="font-normal text-foreground/50">(optional)</span>
          </label>
          <textarea
            id="product-bikes"
            rows={3}
            value={compatibleBikes}
            onChange={(e) => setCompatibleBikes(e.target.value)}
            placeholder="e.g. Yamaha R15 V4, MT-15, KTM Duke 390"
            className="mt-1.5 w-full rounded-xl border border-foreground/15 bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-foreground/40 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="cursor-pointer rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Saving..." : "Register Product"}
          </button>

          <button
            type="button"
            onClick={handleReset}
            disabled={isSubmitting}
            className="cursor-pointer rounded-xl border border-foreground/15 bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-foreground/[0.04]"
          >
            Reset
          </button>

          <Link
            href="/"
            className="ml-auto text-sm font-medium text-foreground/65 transition-colors hover:text-foreground"
          >
            Back to catalog
          </Link>
        </div>
      </form>

      <aside className="space-y-3 lg:sticky lg:top-8 lg:col-span-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-foreground/55">
          Live Card Preview
        </p>
        <ProductCard
          imageSrc="/globe.svg"
          imageAlt={title.trim() || "Product preview"}
          title={title.trim() || "Product Title"}
          description={compatibleBikes.trim() || category}
          price={previewPrice}
          currency="INR"
          imageFit="contain"
        />
      </aside>
    </div>
  );
}
