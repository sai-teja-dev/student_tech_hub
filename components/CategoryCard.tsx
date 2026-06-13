import Link from "next/link";
import Image from "next/image";

type CategoryCardProps = {
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
  itemCount: number;
};

export default function CategoryCard({
  title,
  description,
  href,
  image,
  imageAlt,
  itemCount,
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-white"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-text group-hover:underline">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">{description}</p>
        <p className="mt-4 text-xs font-medium uppercase tracking-wide text-text-muted">
          {itemCount} recommendations
        </p>
      </div>
    </Link>
  );
}
