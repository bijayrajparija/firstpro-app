export default function ProductDetailSkeleton() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="h-4 w-64 animate-pulse rounded bg-foreground/10" />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="aspect-square w-full animate-pulse rounded-2xl bg-foreground/10" />
        </div>

        <div className="space-y-5 lg:col-span-5">
          <div className="h-4 w-32 animate-pulse rounded bg-foreground/10" />
          <div className="h-8 w-full animate-pulse rounded bg-foreground/10" />
          <div className="h-6 w-28 animate-pulse rounded bg-foreground/10" />
          <div className="h-10 w-40 animate-pulse rounded bg-foreground/10" />
          <div className="h-28 w-full animate-pulse rounded-2xl bg-foreground/10" />
          <div className="h-40 w-full animate-pulse rounded-2xl bg-foreground/10" />
        </div>
      </div>
    </div>
  );
}
