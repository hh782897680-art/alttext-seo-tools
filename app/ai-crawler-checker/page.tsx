import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Crawler Checker",
  description: "A planned robots.txt checker for GPTBot, OAI-SearchBot, ClaudeBot, and other AI crawlers."
};

export default function PlannedCrawlerPage() {
  return (
    <main>
      <section className="section hero">
        <div>
          <span className="eyebrow">Coming next</span>
          <h1>AI Crawler Checker</h1>
          <p className="hero-copy">
            This planned tool will test whether major AI crawlers can access your
            URLs through robots.txt and common edge blocking patterns.
          </p>
          <a className="button primary" href="/">
            Try the live alt text generator
          </a>
        </div>
      </section>
    </main>
  );
}
