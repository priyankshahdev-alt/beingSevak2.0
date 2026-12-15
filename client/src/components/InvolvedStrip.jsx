export default function InvolvedStrip({ title }) {
  return (
    <section className="gi-strip" aria-label={title}>
      <span className="gi-strip__shine" aria-hidden="true" />
      <div className="gi-wrap gi-strip__inner">
        <h1>{title}</h1>
      </div>
    </section>
  );
}
