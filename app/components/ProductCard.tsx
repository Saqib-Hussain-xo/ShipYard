import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/app/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const cardStyle = {
    "--card-accent": product.accent,
  } as CSSProperties;

  return (
    <Link
      href={`/products/${product.id}`}
      className="card"
      style={cardStyle}
      aria-label={`${product.name} — $${product.price}`}
    >
      <div className="card-artwork">
        <Image
          src={product.image}
          alt={product.name}
          width={460}
          height={345}
          className="card-img"
          sizes="(max-width: 560px) 100vw, 230px"
        />
      </div>

      <div className="card-body">
        <div className="card-meta">
          <span className="card-category">{product.category}</span>
          <span className="card-price">${product.price}</span>
        </div>

        <h2 className="card-title">{product.name}</h2>
        <p className="card-tagline">{product.tagline}</p>

        <span className="card-cta">
          View details <span aria-hidden="true">&rarr;</span>
        </span>
      </div>
    </Link>
  );
}
