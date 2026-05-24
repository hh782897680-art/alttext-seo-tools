import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { blogPosts, getBlogPost } from "@/lib/blogPosts";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/blog/${post.slug}`
    }
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    mainEntityOfPage: `/blog/${post.slug}`
  };

  return (
    <main>
      <JsonLd data={articleSchema} />
      <section className="section article-hero">
        <span className="eyebrow">Guide</span>
        <h1>{post.title}</h1>
        <p>{post.description}</p>
      </section>

      <article className="section article-body">
        <h2>Who this is for</h2>
        <p>
          This guide is for {post.audience} who need image descriptions that are
          useful for visitors, search engines, and content workflows.
        </p>

        <h2>Recommended workflow</h2>
        <p>{post.workflow}</p>

        <h2>Common mistake</h2>
        <p>{post.pitfall}</p>

        <h2>Checklist</h2>
        <ul>
          {post.checklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2>Use the generator</h2>
        <p>
          Open the <a href="/#generator">free alt text generator</a>, upload a
          relevant image, add the page context, and review the generated text
          before publishing.
        </p>
      </article>
    </main>
  );
}
