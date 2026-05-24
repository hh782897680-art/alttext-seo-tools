import type { Metadata } from "next";
import { ToolLandingPage } from "@/components/ToolLandingPage";
import { toolPages } from "@/lib/toolPages";

const page = toolPages["seo-image-alt-text-generator"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: "/seo-image-alt-text-generator"
  }
};

export default function SeoImageAltTextGeneratorPage() {
  return <ToolLandingPage page={page} slug="seo-image-alt-text-generator" />;
}
