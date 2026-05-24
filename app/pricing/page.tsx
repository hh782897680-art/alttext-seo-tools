import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { CheckoutButton } from "@/components/CheckoutButton";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple pricing for batch alt text generation, CSV exports, and ecommerce workflows.",
  alternates: {
    canonical: "/pricing"
  }
};

const plans = [
  {
    name: "Free",
    price: "$0",
    summary: "For testing the generator and occasional images.",
    features: ["5 free generations", "Single and batch upload", "Standard CSV export", "Shopify CSV export"],
    action: "Use free"
  },
  {
    name: "Pro",
    price: "$12",
    summary: "For creators, small stores, and site owners with regular image work.",
    features: ["500 generations per month", "Batch processing workflow", "CSV and Shopify CSV export", "Priority model queue"],
    action: "Upgrade with Stripe",
    provider: "stripe" as const
  },
  {
    name: "Store",
    price: "$29",
    summary: "For ecommerce teams that need larger batches and cleaner handoff.",
    features: ["2,000 generations per month", "Shopify-focused export", "Reusable product context", "Support for store workflows"],
    action: "Upgrade with Lemon Squeezy",
    provider: "lemon" as const
  }
];

export default function PricingPage() {
  return (
    <main>
      <section className="section hero pricing-hero">
        <div>
          <span className="eyebrow">Pricing</span>
          <h1>Start free, upgrade when image work becomes a backlog</h1>
          <p className="hero-copy">
            Use the free credits to test quality. Upgrade when you need more
            batch generations, exports, and ecommerce workflows.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="section">
          <div className="price-grid">
            {plans.map((plan) => (
              <article className="price-card" key={plan.name}>
                <div>
                  <h2>{plan.name}</h2>
                  <p>{plan.summary}</p>
                </div>
                <strong className="price">{plan.price}</strong>
                <ul className="plan-list">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <CheckCircle2 size={16} />
                      {feature}
                    </li>
                  ))}
                </ul>
                {plan.provider ? (
                  <CheckoutButton provider={plan.provider} plan={plan.name.toLowerCase()}>
                    {plan.action}
                  </CheckoutButton>
                ) : (
                  <a className="button primary" href="/#generator">
                    {plan.action}
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="section content-grid">
          <article className="content-panel">
            <h2>Payment setup</h2>
            <p>
              Stripe and Lemon Squeezy checkout buttons are wired through the
              billing API. Add checkout URLs in your environment variables before
              accepting real payments.
            </p>
          </article>
          <article className="content-panel">
            <h3>Environment variables</h3>
            <ul>
              <li>STRIPE_CHECKOUT_URL</li>
              <li>LEMON_SQUEEZY_CHECKOUT_URL</li>
              <li>NEXT_PUBLIC_FREE_GENERATION_LIMIT</li>
            </ul>
          </article>
        </div>
      </section>
    </main>
  );
}
