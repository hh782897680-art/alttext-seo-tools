import type { Metadata } from "next";
import { ToolLandingPage } from "@/components/ToolLandingPage";
import { toolPages } from "@/lib/toolPages";

const page = toolPages["wcag-alt-text-generator"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: "/wcag-alt-text-generator"
  }
};

export default function WcagAltTextGeneratorPage() {
  return <ToolLandingPage page={page} slug="wcag-alt-text-generator" />;
}
