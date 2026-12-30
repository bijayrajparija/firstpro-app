import { io } from "next/cache";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { isFirebaseConfigured } from "@/lib/firebase/config";
import { getProducts } from "@/services/productService";
import type { Product } from "@/types/product";

interface ProductGridProps {
  limit?: number;
}

async function loadProducts(limit?: number): Promise<{
  products: Product[] | null;
  notConfigured: boolean;
}> {
  await io();

  if (!isFirebaseConfigured()) {
    return { products: null, notConfigured: true };
  }

  try {
    const products = await getProducts(limit);
    return { products, notConfigured: false };
  } catch {
    return { products: null, notConfigured: false };
  }
}

export default async function ProductGrid({ limit = 5 }: ProductGridProps) {
  const { products, notConfigured } = await loadProducts(limit);

  if (notConfigured) {
    return (
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-8 text-center">
        <p className="text-base font-semibold text-foreground">
          Firebase is not configured yet
        </p>
        <p className="mt-1 text-sm text-foreground/70">
          Copy <code className="font-mono text-xs">.env.example</code> to{" "}
          <code className="font-mono text-xs">.env.local</code> and add your
          Firebase project credentials.
        </p>
      </div>
    );
  }

  if (!products) {
    return (
      <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-8 text-center">
        <p className="text-base font-medium text-foreground">
          Unable to load products from Firestore.
        </p>
        <p className="mt-1 text-sm text-foreground/65">
          Check your Firestore rules, collection name, and network connection.
        </p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-8 text-center">
        <p className="text-base font-medium text-foreground">
          No products in Firestore yet.
        </p>
        <p className="mt-1 text-sm text-foreground/65">
          Register your first product to see it listed here.
        </p>
        <Link
          href="/products/new"
          className="mt-5 inline-flex rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          + Register Product
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.product_id}
          imageSrc="/globe.svg"
          imageAlt={product.title}
          title={product.title}
          description={product.compatible_bikes ?? product.category}
          price={product.price}
          currency="INR"
          imageFit="contain"
          href={`/products/${product.product_id}`}
        />
      ))}
    </div>
  );
}
