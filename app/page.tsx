import type { Metadata } from "next";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export const metadata: Metadata = {
  title: "ShipYard: Gear for builders, runners, and explorers",
  description:
    "Browse sneakers, audio, wearables, and gadgets in the ShipYard catalog.",
};

export default function HomePage() {
  return (
    <main className="page-shell">
      <header className="hero">
        <div className="hero-badge">ShipYard Catalog</div>
        <h1 className="hero-title">ShipYard</h1>
        <p className="hero-description">
          Gear for people who build, run, and explore.
        </p>
        <div className="hero-stats">
          <span className="product-count">
            {products.length} curated products
          </span>
        </div>
      </header>

      <section aria-label="Product catalog" className="catalog-section">
        <div className="grid">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index === 0}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
