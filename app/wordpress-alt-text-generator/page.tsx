import type { Metadata } from "next";
import { ToolLandingPage } from "@/components/ToolLandingPage";
import { toolPages } from "@/lib/toolPages";

const page = toolPages["wordpress-alt-text-generator"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: "/wordpress-alt-text-generator"
  }
};

export default function WordPressAltTextGeneratorPage() {
  return <ToolLandingPage page={page} slug="wordpress-alt-text-generator" />;
}
