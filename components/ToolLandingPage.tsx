import { AltTextGenerator } from "@/components/AltTextGenerator";
import { JsonLd } from "@/components/JsonLd";
import { toolPages, type ToolPageConfig } from "@/lib/toolPages";

export function ToolLandingPage({ page, slug }: { page: ToolPageConfig; slug: string }) {
  const relatedTools = Object.entries(toolPages)
    .filter(([toolSlug]) => toolSlug !== slug)
    .slice(0, 4);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };

  return (
    <main>
      <JsonLd data={faqSchema} />
      <section className="section hero">
        <div>
          <span className="eyebrow">Free image alt text tool</span>
          <h1>{page.title}</h1>
          <p className="hero-copy">{page.description}</p>
          <div className="trust-row" aria-label="Use cases">
            <div className="trust-item">
              <strong>Audience</strong>
              <span>{page.audience}</span>
            </div>
            <div className="trust-item">
              <strong>Best for</strong>
              <span>{page.focus}</span>
            </div>
            <div className="trust-item">
              <strong>Output</strong>
              <span>Alt text drafts and image filename ideas</span>
            </div>
          </div>
        </div>
        <AltTextGenerator />
      </section>

      <section className="band">
        <div className="section content-grid">
          <article className="content-panel">
            <h2>{page.introTitle}</h2>
            <p>{page.intro}</p>
          </article>
          <article className="content-panel">
            <h3>Best for</h3>
            <ul>
              {page.bestFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="band">
        <div className="section">
          <div className="section-heading">
            <h2>How to use this page</h2>
            <p>Use the generator as a first draft, then make the final text match your page.</p>
          </div>
          <div className="feature-grid">
            {page.steps.map((step) => (
              <article className="feature-card" key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="section content-grid">
          <article className="content-panel">
            <h2>Examples to try</h2>
            <ul>
              {page.examples.map((example) => (
                <li key={example}>{example}</li>
              ))}
            </ul>
          </article>
          <article className="content-panel">
            <h3>Writing tips</h3>
            <ul>
              {page.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="band">
        <div className="section">
          <div className="section-heading">
            <h2>{page.title} FAQ</h2>
            <p>Short answers for this specific workflow.</p>
          </div>
          <div className="faq-list">
            {page.faq.map((item) => (
              <article className="faq-item" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="section">
          <div className="section-heading">
            <h2>Related tools</h2>
            <p>Switch to a more specific workflow when your image set changes.</p>
          </div>
          <div className="tool-matrix">
            {relatedTools.map(([toolSlug, tool]) => (
              <a className="matrix-item available" href={`/${toolSlug}`} key={toolSlug}>
                <strong>{tool.title}</strong>
                <span>{tool.description}</span>
                <span className="matrix-meta">Open tool</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
