import type { Metadata } from "next";
import { ToolLandingPage } from "@/components/ToolLandingPage";
import { toolPages } from "@/lib/toolPages";

const page = toolPages["ai-alt-text-generator"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: "/ai-alt-text-generator"
  }
};

export default function AiAltTextGeneratorPage() {
  return <ToolLandingPage page={page} slug="ai-alt-text-generator" />;
}
