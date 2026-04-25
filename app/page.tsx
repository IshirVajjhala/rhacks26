import Link from "next/link";

export default function HomePage() {
  return (
    <div className="grid">
      <section className="hero">
        <h1>Understand what is in your food.</h1>
        <p>
          NutriScope gives a transparent nutrition breakdown inspired by score-first product discovery experiences.
          Paste nutrients and ingredients, then get a balanced, evidence-grounded health snapshot.
        </p>
        <div className="cta-row">
          <Link className="button button-primary" href="/analyze">
            Start Analysis
          </Link>
          <Link className="button button-secondary" href="/results">
            View Sample Results
          </Link>
        </div>
      </section>

      <section className="grid grid-three">
        <article className="info-tile">
          <h3>Nutrient Analysis</h3>
          <p>Each nutrient includes intake context, practical risk levels, and concise biological impact.</p>
        </article>
        <article className="info-tile">
          <h3>Ingredient Analysis</h3>
          <p>Ingredient role and health context are explained with a neutral, dosage-aware framing.</p>
        </article>
        <article className="info-tile">
          <h3>Overall Health Summary</h3>
          <p>A 0-100 score and verdict highlight positives, concerns, and who may need caution.</p>
        </article>
      </section>
    </div>
  );
}
