import type { CSSProperties } from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/app/data/products";

const BASE_PATH = "/ShipYard";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => <p className="reviews-loading">Loading reviews…</p>,
});

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product not found | ShipYard",
      description:
        "The requested product could not be found in the ShipYard catalog.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.tagline,
  };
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
        <div className="detail-artwork">
          <Image
            src={`${BASE_PATH}${product.image}`}
            alt={product.name}
            width={460}
            height={345}
            className="detail-img"
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, 460px"
          />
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

      <Reviews productId={product.id} />
    </main>
  );
}
