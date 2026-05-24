import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  ClipboardCheck,
  FileText,
  ImagePlus,
  Languages,
  Search,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { AltTextGenerator } from "@/components/AltTextGenerator";
import { JsonLd } from "@/components/JsonLd";

const homeFaq = [
  {
    question: "Is generated alt text enough for accessibility compliance?",
    answer:
      "No automated tool can guarantee compliance. Use the generated text as a draft, then check that it accurately describes the image in the context of your page."
  },
  {
    question: "What makes good SEO alt text?",
    answer:
      "Good alt text describes the image clearly, uses relevant keywords only when natural, and avoids stuffing repeated phrases."
  },
  {
    question: "Can this work for ecommerce product images?",
    answer:
      "Yes. The generator includes product-focused output that works well for Shopify, WooCommerce, Etsy, and marketplace listings."
  }
];

export default function Home() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://alttextseotools.com";
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AltText SEO Tools",
    applicationCategory: "SEOApplication",
    operatingSystem: "Web",
    url: siteUrl,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    },
    featureList: [
      "Alt text generation",
      "Batch image upload",
      "CSV export",
      "Shopify CSV export",
      "Image filename suggestions"
    ]
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaq.map((item) => ({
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
      <JsonLd data={softwareSchema} />
      <JsonLd data={faqSchema} />
      <section className="section hero">
        <div>
          <span className="eyebrow">
            <Sparkles size={16} /> Free image alt text tool
          </span>
          <h1>Generate SEO-Friendly Alt Text in Seconds</h1>
          <p className="hero-copy">
            Upload an image and get clean alt text you can paste into your
            website. Add page context or a keyword when it helps, then review the
            result before publishing.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#generator">
              Start with an image <ArrowRight size={17} />
            </a>
            <a className="button" href="#examples">
              See examples
            </a>
          </div>
          <div className="trust-row" aria-label="Key benefits">
            <div className="trust-item">
              <strong>No signup</strong>
              <span>Use the generator without creating an account.</span>
            </div>
            <div className="trust-item">
              <strong>3 drafts</strong>
              <span>SEO, accessibility, and product-focused options.</span>
            </div>
            <div className="trust-item">
              <strong>Copy ready</strong>
              <span>Paste into Shopify, WordPress, Etsy, or HTML.</span>
            </div>
          </div>
        </div>
        <div id="generator">
          <AltTextGenerator />
        </div>
      </section>

      <section className="band" id="toolkit">
        <div className="section">
          <div className="section-heading">
            <h2>Made for everyday image work</h2>
            <p>
              A small utility should get out of the way. Upload, add context,
              copy the version that fits the page, and keep publishing.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <ImagePlus size={24} />
              <h3>Product photos</h3>
              <p>
                Write useful alt text for product shots, detail photos, lifestyle
                images, and collection pages.
              </p>
            </article>
            <article className="feature-card">
              <FileText size={24} />
              <h3>Blog images</h3>
              <p>
                Draft descriptions for featured images, diagrams, screenshots,
                tutorials, and editorial graphics.
              </p>
            </article>
            <article className="feature-card">
              <ShieldCheck size={24} />
              <h3>Accessibility cleanup</h3>
              <p>
                Backfill missing descriptions during a site audit, then review
                each result for accuracy and context.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="section">
          <div className="section-heading">
            <h2>How it works</h2>
            <p>
              The tool keeps the workflow simple so you can handle one image or a
              backlog of old media library files.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <BadgeCheck size={24} />
              <h3>1. Upload</h3>
              <p>Choose a PNG, JPG, WebP, or GIF image from your computer.</p>
            </article>
            <article className="feature-card">
              <BookOpen size={24} />
              <h3>2. Add context</h3>
              <p>Tell the tool where the image will appear or what keyword matters.</p>
            </article>
            <article className="feature-card">
              <ClipboardCheck size={24} />
              <h3>3. Copy</h3>
              <p>Pick the best version, edit if needed, and paste it into your CMS.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="band" id="examples">
        <div className="section content-grid">
          <article className="content-panel">
            <h2>Good alt text, without the weird stuff</h2>
            <p>
              Good alt text describes the important visual information in plain
              language. It should help someone understand the image if they cannot
              see it, and it should fit the page where the image appears.
            </p>
          </article>
          <article className="content-panel">
            <h3>Simple rules</h3>
            <ul>
              <li>Describe what matters in the image, not every tiny detail.</li>
              <li>Use a product name or keyword only when it sounds natural.</li>
              <li>Avoid filler like "image of" or repeated marketing phrases.</li>
              <li>Use empty alt text for purely decorative images.</li>
              <li>Review generated text before publishing it on a client or store page.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="band">
        <div className="section">
          <div className="section-heading">
            <h2>Choose the page you are working on</h2>
            <p>Each page uses the same generator with examples for a specific workflow.</p>
          </div>
          <div className="tool-matrix">
            <a className="matrix-item available" href="/shopify-alt-text-generator">
              <ImagePlus size={24} />
              <strong>Shopify images</strong>
              <span>Product, collection, and blog images for online stores.</span>
              <span className="matrix-meta">Open tool</span>
            </a>
            <a className="matrix-item available" href="/wordpress-alt-text-generator">
              <FileText size={24} />
              <strong>WordPress images</strong>
              <span>Media library files, blog images, screenshots, and guides.</span>
              <span className="matrix-meta">Open tool</span>
            </a>
            <a className="matrix-item available" href="/seo-image-alt-text-generator">
              <Search size={24} />
              <strong>Image SEO</strong>
              <span>Natural descriptions that support search without stuffing.</span>
              <span className="matrix-meta">Open tool</span>
            </a>
            <a className="matrix-item available" href="/etsy-image-alt-text-generator">
              <Languages size={24} />
              <strong>Etsy listings</strong>
              <span>Listing photos, mockups, digital products, and handmade items.</span>
              <span className="matrix-meta">Open tool</span>
            </a>
          </div>
        </div>
      </section>

      <section className="band" id="faq">
        <div className="section">
          <div className="section-heading">
            <h2>FAQ</h2>
            <p>Short answers for searchers and future rich snippets.</p>
          </div>
          <div className="faq-list">
            {homeFaq.map((item) => (
              <article className="faq-item" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
