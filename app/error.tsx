"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="page-shell">
      <section className="status-card" role="alert">
        <p className="status-code">Something went wrong</p>
        <h1 className="status-title">Unable to load this page</h1>
        <p className="status-text">
          An unexpected error occurred while loading ShipYard. Please try again.
        </p>
        <button type="button" className="status-button" onClick={() => reset()}>
          Try again
        </button>
      </section>
    </main>
  );
}
