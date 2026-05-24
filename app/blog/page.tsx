import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/blogPosts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Long-tail guides for alt text, image SEO, accessibility, Shopify, WordPress, Etsy, and ecommerce workflows.",
  alternates: {
    canonical: "/blog"
  }
};

export default function BlogIndexPage() {
  return (
    <main>
      <section className="section hero">
        <div>
          <span className="eyebrow">Alt text guides</span>
          <h1>Practical image SEO and accessibility guides</h1>
          <p className="hero-copy">
            Short, specific guides for the image workflows people search for:
            Shopify products, WordPress media, Etsy listings, accessibility
            audits, screenshots, and more.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="section blog-grid">
          {blogPosts.map((post) => (
            <a className="blog-card" href={`/blog/${post.slug}`} key={post.slug}>
              <h2>{post.title}</h2>
              <p>{post.description}</p>
              <span>
                Read guide <ArrowRight size={15} />
              </span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
