import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolLandingPage } from "@/components/ToolLandingPage";
import { toolPages } from "@/lib/toolPages";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = toolPages[slug];

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: `/${slug}`
    }
  };
}

export function generateStaticParams() {
  return Object.keys(toolPages).map((slug) => ({ slug }));
}

export default async function DynamicToolLandingPage({ params }: PageProps) {
  const { slug } = await params;
  const page = toolPages[slug];

  if (!page) {
    notFound();
  }

  return <ToolLandingPage page={page} slug={slug} />;
}
