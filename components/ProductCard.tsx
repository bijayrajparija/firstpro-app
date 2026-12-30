import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export interface ProductCardProps {
  /** Image source URL or static import */
  imageSrc?: string | StaticImageData;
  /** Accessible alt text for the image (defaults to title) */
  imageAlt?: string;
  /** Product or item name/title */
  title: string;
  /** Short description shown below the title */
  description: string;
  /** Price (formatted string like "$49.00" or number) */
  price: string | number;
  /** Optional currency code used when price is a number (defaults to "USD") */
  currency?: string;
  /** Optional click/navigation target */
  href?: string;
  /** How the image fits its container (defaults to "cover") */
  imageFit?: "cover" | "contain";
}

function formatPrice(price: string | number, currency = "INR"): string {
  if (typeof price === "string") {
    return price;
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
  }).format(price);
}

export default function ProductCard({
  imageSrc = "/globe.svg",
  imageAlt,
  title,
  description,
  price,
  currency = "INR",
  href,
  imageFit = "cover",
}: ProductCardProps) {
  const isRemoteUrl =
    typeof imageSrc === "string" &&
    (imageSrc.startsWith("http://") || imageSrc.startsWith("https://"));

  const cardContent = (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.03] font-sans text-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-sm hover:shadow-indigo-500/5">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-indigo-500/10 via-sky-500/10 to-emerald-500/10">
        <Image
          src={imageSrc}
          alt={imageAlt ?? title}
          fill
          unoptimized={isRemoteUrl}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={
            imageFit === "contain"
              ? "object-contain p-8 transition-transform duration-500 group-hover:scale-105"
              : "object-cover transition-transform duration-500 group-hover:scale-105"
          }
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="flex items-baseline gap-2">
          <h3 className="max-w-[60%] shrink-0 truncate text-lg font-semibold tracking-tight text-foreground">
            {title}
          </h3>
          <p className="min-w-0 truncate text-sm text-foreground/70">
            {description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-base font-semibold text-foreground">
            {formatPrice(price, currency)}
          </span>
        </div>
      </div>
    </article>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        {cardContent}
      </Link>
    );
  }

  return cardContent;
}
