import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell">
      <section className="not-found-card" aria-labelledby="not-found-title">
        <div className="not-found-emoji" aria-hidden="true">
          🧭
        </div>
        <p className="not-found-code">404</p>
        <h1 id="not-found-title" className="not-found-title">
          Product not found
        </h1>
        <p className="not-found-message">
          We could not find the item you were looking for. It may have been
          moved or the product link is invalid.
        </p>
        <Link href="/" className="not-found-link">
          <span aria-hidden="true">&larr;</span> Back to catalog
        </Link>
      </section>
    </main>
  );
}
