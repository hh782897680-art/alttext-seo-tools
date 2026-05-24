import type { Metadata } from "next";
import { ToolLandingPage } from "@/components/ToolLandingPage";
import { toolPages } from "@/lib/toolPages";

const page = toolPages["shopify-alt-text-generator"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: "/shopify-alt-text-generator"
  }
};

export default function ShopifyAltTextGeneratorPage() {
  return <ToolLandingPage page={page} slug="shopify-alt-text-generator" />;
}
