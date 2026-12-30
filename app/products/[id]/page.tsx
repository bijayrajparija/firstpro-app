import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/products/ProductDetail";
import ProductDetailSkeleton from "@/components/products/ProductDetailSkeleton";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

async function ProductDetailLoader({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!id || id.length > 36) {
    notFound();
  }

  return <ProductDetail id={id} />;
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <main className="flex-1 bg-background px-6 py-10 font-sans text-foreground sm:px-10 lg:px-16">
      <Suspense fallback={<ProductDetailSkeleton />}>
        <ProductDetailLoader params={params} />
      </Suspense>
    </main>
  );
}
