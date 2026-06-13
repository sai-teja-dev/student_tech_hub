import Image from "next/image";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-white">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
          {product.subcategory}
        </p>
        <h3 className="mt-1 text-lg font-semibold text-text">{product.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-text-muted">{product.description}</p>

        <div className="mt-4">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-text">Key Features</h4>
          <ul className="mt-2 space-y-1">
            {product.features.map((feature) => (
              <li key={feature} className="text-sm text-text-muted">
                • {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-text">Pros</h4>
            <ul className="mt-2 space-y-1">
              {product.pros.map((pro) => (
                <li key={pro} className="text-sm text-text-muted">
                  + {pro}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-text">Cons</h4>
            <ul className="mt-2 space-y-1">
              {product.cons.map((con) => (
                <li key={con} className="text-sm text-text-muted">
                  − {con}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-auto pt-5">
          <p className="text-sm font-medium text-text">Estimated price: {product.priceRange}</p>
          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-text hover:bg-primary-dark"
          >
            Check Price
          </a>
          <p className="mt-2 text-center text-xs text-text-muted">
            Affiliate link — we may earn a commission at no extra cost to you.
          </p>
        </div>
      </div>
    </article>
  );
}
