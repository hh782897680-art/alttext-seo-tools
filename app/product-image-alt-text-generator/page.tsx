import type { Metadata } from "next";
import { ToolLandingPage } from "@/components/ToolLandingPage";
import { toolPages } from "@/lib/toolPages";

const page = toolPages["product-image-alt-text-generator"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: "/product-image-alt-text-generator"
  }
};

export default function ProductImageAltTextGeneratorPage() {
  return <ToolLandingPage page={page} slug="product-image-alt-text-generator" />;
}
