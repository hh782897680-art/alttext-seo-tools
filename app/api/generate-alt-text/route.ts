import { NextResponse } from "next/server";
import OpenAI from "openai";
import { consumeFreeCredit, freeQuotaHeaders, getFreeQuota, isValidEmail } from "@/lib/freeQuota";
import { checkRateLimit, rateLimitHeaders } from "@/lib/rateLimit";

export const runtime = "nodejs";

type AltTextPayload = {
  seoAlt: string;
  accessibilityAlt: string;
  productAlt: string;
  filename: string;
  notes: string;
};

const allowedTypes = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);

export async function POST(request: Request) {
  try {
    const rateLimit = checkRateLimit(request);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a bit before generating more alt text." },
        {
          status: 429,
          headers: rateLimitHeaders(rateLimit)
        }
      );
    }

    const formData = await request.formData();
    const image = formData.get("image");
    const platform = String(formData.get("platform") || "Website");
    const keyword = String(formData.get("keyword") || "").trim();
    const context = String(formData.get("context") || "").trim();
    const email = String(formData.get("email") || "").trim().toLowerCase();

    if (!(image instanceof File)) {
      return NextResponse.json({ error: "Upload an image first." }, { status: 400 });
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Sign in with an email before generating alt text." }, { status: 401 });
    }

    if (!allowedTypes.has(image.type)) {
      return NextResponse.json({ error: "Unsupported image type." }, { status: 400 });
    }

    if (image.size > 8 * 1024 * 1024) {
      return NextResponse.json({ error: "Image must be smaller than 8 MB." }, { status: 400 });
    }

    const quota = getFreeQuota(email);

    if (quota.remaining <= 0) {
      return NextResponse.json(
        { error: "Free credits used. Upgrade to continue generating alt text." },
        {
          status: 402,
          headers: {
            ...rateLimitHeaders(rateLimit),
            ...freeQuotaHeaders(quota)
          }
        }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      const nextQuota = consumeFreeCredit(email);

      return NextResponse.json({
        ...demoResult(platform, keyword, context, image.name),
        demo: true
      }, {
        headers: {
          ...rateLimitHeaders(rateLimit),
          ...freeQuotaHeaders(nextQuota)
        }
      });
    }

    const bytes = Buffer.from(await image.arrayBuffer());
    const base64 = bytes.toString("base64");
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      input: [
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: [
                "You are an SEO and web accessibility assistant.",
                "Analyze the uploaded image and return strict JSON only.",
                "Create concise, accurate alt text. Do not keyword-stuff.",
                "Do not claim legal compliance.",
                `Platform: ${platform}`,
                keyword ? `Target keyword: ${keyword}` : "Target keyword: none",
                context ? `Page or product context: ${context}` : "Page or product context: none",
                "Required JSON keys: seoAlt, accessibilityAlt, productAlt, filename, notes.",
                "filename must be lowercase kebab-case with a .jpg extension unless another extension is clearly better."
              ].join("\n")
            },
            {
              type: "input_image",
              image_url: `data:${image.type};base64,${base64}`,
              detail: "low"
            }
          ]
        }
      ],
      text: {
        format: {
          type: "json_schema",
          name: "alt_text_result",
          schema: {
            type: "object",
            additionalProperties: false,
            properties: {
              seoAlt: { type: "string" },
              accessibilityAlt: { type: "string" },
              productAlt: { type: "string" },
              filename: { type: "string" },
              notes: { type: "string" }
            },
            required: ["seoAlt", "accessibilityAlt", "productAlt", "filename", "notes"]
          }
        }
      },
      max_output_tokens: 500
    });

    const parsed = JSON.parse(response.output_text) as AltTextPayload;
    const nextQuota = consumeFreeCredit(email);

    return NextResponse.json(parsed, {
      headers: {
        ...rateLimitHeaders(rateLimit),
        ...freeQuotaHeaders(nextQuota)
      }
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Could not generate alt text. Please try a clearer image." },
      { status: 500 }
    );
  }
}

function demoResult(platform: string, keyword: string, context: string, originalName: string): AltTextPayload {
  const subject = keyword || context || cleanSubject(originalName) || "website image";
  const normalized = subject
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 70);

  return {
    seoAlt: `${subject} shown in a clear ${platform.toLowerCase()} image for search-friendly page content.`,
    accessibilityAlt: `Image related to ${subject}. Review this draft to make sure it matches the visual context accurately.`,
    productAlt: `${subject} product image for ${platform}.`,
    filename: `${normalized || "seo-image"}.jpg`,
    notes: "Demo result generated without image analysis. Add OPENAI_API_KEY for real visual understanding."
  };
}

function cleanSubject(name: string) {
  return name
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[-_]+/g, " ")
    .trim();
}
