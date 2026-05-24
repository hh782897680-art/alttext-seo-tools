import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WCAG Color Contrast Checker",
  description: "A planned free WCAG contrast checker for website owners, designers, and developers."
};

export default function PlannedContrastPage() {
  return <PlannedPage title="WCAG Color Contrast Checker" />;
}

function PlannedPage({ title }: { title: string }) {
  return (
    <main>
      <section className="section hero">
        <div>
          <span className="eyebrow">Coming next</span>
          <h1>{title}</h1>
          <p className="hero-copy">
            This tool is reserved for the next phase of the SEO and accessibility
            toolkit. It will check text, button, and background color pairs.
          </p>
          <a className="button primary" href="/">
            Try the live alt text generator
          </a>
        </div>
      </section>
    </main>
  );
}
