import Link from "next/link";
import CreateProductForm from "@/components/products/CreateProductForm";

export default function NewProductPage() {
  return (
    <main className="flex-1 bg-background px-6 py-12 font-sans text-foreground sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs text-foreground/60"
        >
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-foreground">Register Product</span>
        </nav>

        <header className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Register a New Product
          </h1>
          <p className="mt-2 text-sm text-foreground/65">
            Create a new product document in Firebase Firestore.
          </p>
        </header>

        <CreateProductForm />
      </div>
    </main>
  );
}
