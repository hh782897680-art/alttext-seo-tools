import type { Metadata } from "next";
import { ToolLandingPage } from "@/components/ToolLandingPage";
import { toolPages } from "@/lib/toolPages";

const page = toolPages["etsy-image-alt-text-generator"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: "/etsy-image-alt-text-generator"
  }
};

export default function EtsyImageAltTextGeneratorPage() {
  return <ToolLandingPage page={page} slug="etsy-image-alt-text-generator" />;
}
