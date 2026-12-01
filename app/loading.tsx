export default function Loading() {
  return (
    <main className="page-shell">
      <section className="status-card" aria-busy="true" aria-live="polite">
        <div className="status-spinner" aria-hidden="true" />
        <p className="status-text">Loading ShipYard&hellip;</p>
      </section>
    </main>
  );
}
