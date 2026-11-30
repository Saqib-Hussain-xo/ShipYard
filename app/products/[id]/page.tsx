import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/app/data/products";

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  const detailStyle = {
    "--card-accent": product.accent,
  } as CSSProperties;

  return (
    <main className="page-shell">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/" className="back-link">
          <span aria-hidden="true">&larr;</span> Back to catalog
        </Link>
      </nav>

      <article className="detail-layout" style={detailStyle}>
        <div className="detail-artwork" aria-hidden="true">
          <span className="detail-emoji">{product.emoji}</span>
        </div>

        <div className="detail-info">
          <span className="detail-category">{product.category}</span>
          <h1 className="detail-title">{product.name}</h1>
          <p className="detail-tagline">{product.tagline}</p>
          <p className="detail-price">${product.price}</p>

          <p className="detail-description">{product.description}</p>

          <section className="detail-specs" aria-labelledby="specs-heading">
            <h2 id="specs-heading" className="specs-heading">
              Specifications
            </h2>
            <ul className="specs-list">
              {product.specs.map((spec) => (
                <li key={spec} className="specs-item">
                  {spec}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </main>
  );
}
