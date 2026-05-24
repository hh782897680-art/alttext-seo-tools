import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Schema Markup Generator",
  description: "A planned JSON-LD schema generator for SEO and machine-readable website structure."
};

export default function PlannedSchemaPage() {
  return (
    <main>
      <section className="section hero">
        <div>
          <span className="eyebrow">Coming next</span>
          <h1>Schema Markup Generator</h1>
          <p className="hero-copy">
            This planned tool will generate JSON-LD for LocalBusiness, Product,
            Article, Organization, and FAQ pages.
          </p>
          <a className="button primary" href="/">
            Try the live alt text generator
          </a>
        </div>
      </section>
    </main>
  );
}
