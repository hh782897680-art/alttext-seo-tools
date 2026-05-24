export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  audience: string;
  workflow: string;
  pitfall: string;
  checklist: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "alt-text-generator-for-shopify-products",
    title: "Alt Text Generator for Shopify Products",
    description: "How to write better alt text for Shopify product photos without stuffing keywords.",
    audience: "Shopify merchants",
    workflow: "Start with the product name, add visible attributes such as color or material, then make each gallery image distinct.",
    pitfall: "Many stores paste the same sentence across every product angle, which makes the image set less useful.",
    checklist: ["Name the product type", "Mention visible variant details", "Keep lifestyle photos specific", "Avoid repeating the store name"]
  },
  {
    slug: "wordpress-image-alt-text-guide",
    title: "WordPress Image Alt Text Guide",
    description: "A practical workflow for adding alt text to WordPress media library images.",
    audience: "WordPress site owners",
    workflow: "Prioritize posts that already receive traffic, then update featured images, screenshots, and key in-post visuals.",
    pitfall: "Using the file name as alt text is rarely enough, especially for screenshots and tutorial images.",
    checklist: ["Start with high-traffic posts", "Use the post topic as context", "Edit screenshots manually", "Skip decorative theme images"]
  },
  {
    slug: "etsy-listing-image-alt-text",
    title: "Etsy Listing Image Alt Text",
    description: "How Etsy sellers can describe listing images, mockups, and digital product previews.",
    audience: "Etsy sellers",
    workflow: "Use the product type and visible style details, then keep tags separate from image descriptions.",
    pitfall: "Pasting all Etsy tags into image text creates awkward descriptions that do not help real users.",
    checklist: ["Describe the mockup", "Mention visible style", "Separate tags from alt text", "Use clear filenames"]
  },
  {
    slug: "product-image-alt-text-examples",
    title: "Product Image Alt Text Examples",
    description: "Examples for main photos, detail shots, lifestyle images, and packaging photos.",
    audience: "ecommerce teams",
    workflow: "Match the description to the job of each image in the product gallery.",
    pitfall: "A generic product sentence does not explain why a close-up, scale shot, or packaging image exists.",
    checklist: ["Identify image role", "Describe visible details", "Avoid marketing claims", "Make variants unique"]
  },
  {
    slug: "seo-alt-text-without-keyword-stuffing",
    title: "SEO Alt Text Without Keyword Stuffing",
    description: "How to use keywords naturally in image alt text for SEO.",
    audience: "SEO specialists",
    workflow: "Use one relevant page topic when it genuinely describes the image, then write for clarity first.",
    pitfall: "Repeating exact-match keywords across every image can make the page look low quality.",
    checklist: ["Use one main concept", "Describe the image first", "Avoid repeated phrases", "Support images with nearby text"]
  },
  {
    slug: "wcag-alt-text-for-informative-images",
    title: "WCAG Alt Text for Informative Images",
    description: "A simple approach to writing alt text for images that add information to a page.",
    audience: "accessibility reviewers",
    workflow: "Decide what information the image contributes, then summarize that purpose in plain language.",
    pitfall: "Visual captions often describe appearance but miss the information the user actually needs.",
    checklist: ["Identify image purpose", "Keep it concise", "Avoid redundant phrases", "Review in page context"]
  },
  {
    slug: "decorative-images-empty-alt-text",
    title: "When Decorative Images Need Empty Alt Text",
    description: "How to decide when an image should use alt text or alt empty.",
    audience: "designers and developers",
    workflow: "Ask whether the image adds meaning. If it is decorative, use an empty alt attribute.",
    pitfall: "Forcing descriptions onto purely decorative images can make screen reader navigation noisier.",
    checklist: ["Check if meaning changes", "Use empty alt for decoration", "Do not describe background flourishes", "Document theme patterns"]
  },
  {
    slug: "alt-text-for-real-estate-images",
    title: "Alt Text for Real Estate Images",
    description: "Examples and tips for describing property photos and listing images.",
    audience: "real estate agents",
    workflow: "Describe the room, feature, or exterior view that matters to the listing.",
    pitfall: "Generic phrases like beautiful home do not explain what the photo shows.",
    checklist: ["Name the room", "Mention key features", "Avoid subjective hype", "Keep listing context clear"]
  },
  {
    slug: "alt-text-for-restaurant-websites",
    title: "Alt Text for Restaurant Websites",
    description: "How restaurants can write useful alt text for food, interior, and menu images.",
    audience: "restaurant owners",
    workflow: "Describe the dish, ingredient, space, or dining context visible in the image.",
    pitfall: "Menus and food photos often use vague descriptions that do not help search or accessibility.",
    checklist: ["Name the dish", "Mention visible ingredients", "Describe atmosphere photos", "Summarize menu screenshots"]
  },
  {
    slug: "alt-text-for-saas-screenshots",
    title: "Alt Text for SaaS Screenshots",
    description: "How SaaS teams can describe UI screenshots on landing pages and docs.",
    audience: "SaaS marketers",
    workflow: "Describe the screen, feature, and visible state instead of every interface element.",
    pitfall: "Screenshots often need context; a raw list of buttons rarely helps.",
    checklist: ["Name the feature", "Mention the screen state", "Keep details selective", "Add longer text nearby for complex flows"]
  },
  {
    slug: "alt-text-for-blog-featured-images",
    title: "Alt Text for Blog Featured Images",
    description: "A clean workflow for describing featured images in blog posts.",
    audience: "bloggers",
    workflow: "Use the article topic as context, then describe the visual idea in a single useful sentence.",
    pitfall: "Repeating the article title as alt text may not describe the image.",
    checklist: ["Use post topic as context", "Describe the actual visual", "Avoid headline duplication", "Skip decorative stock imagery when needed"]
  },
  {
    slug: "alt-text-for-infographics",
    title: "Alt Text for Infographics",
    description: "How to handle charts, diagrams, and dense infographic images.",
    audience: "content marketers",
    workflow: "Use short alt text to identify the infographic, then put the important data in visible page copy.",
    pitfall: "Alt text alone cannot carry an entire complex graphic.",
    checklist: ["Identify the graphic", "Summarize key takeaway", "Add long description", "Include data in page text"]
  },
  {
    slug: "bulk-alt-text-generation-workflow",
    title: "Bulk Alt Text Generation Workflow",
    description: "How to process many images without creating low-quality repeated descriptions.",
    audience: "site owners",
    workflow: "Group images by page or product type, generate in batches, then review the highest-value pages first.",
    pitfall: "Bulk generation without review can create inaccurate or repeated descriptions.",
    checklist: ["Group similar images", "Use context per batch", "Review samples", "Export CSV for handoff"]
  },
  {
    slug: "shopify-csv-image-alt-text",
    title: "Shopify CSV Image Alt Text",
    description: "How to prepare image alt text for Shopify CSV workflows.",
    audience: "Shopify operators",
    workflow: "Export generated alt text with image position and product handle fields, then map the values during your import workflow.",
    pitfall: "CSV imports can overwrite data, so always test with a small product set first.",
    checklist: ["Keep handles consistent", "Check image position", "Test a small import", "Back up product data"]
  },
  {
    slug: "image-filename-seo-guide",
    title: "Image Filename SEO Guide",
    description: "How descriptive filenames and alt text work together.",
    audience: "SEO editors",
    workflow: "Use lowercase descriptive filenames before upload, then write alt text that explains the image in context.",
    pitfall: "A good filename does not replace alt text, and alt text does not fix a vague image.",
    checklist: ["Use kebab-case filenames", "Keep names readable", "Avoid keyword lists", "Match the page topic"]
  },
  {
    slug: "alt-text-for-accessibility-audits",
    title: "Alt Text for Accessibility Audits",
    description: "How to review missing, empty, and low-quality alt text during an audit.",
    audience: "accessibility consultants",
    workflow: "Classify each image as informative, decorative, functional, or complex before writing or removing alt text.",
    pitfall: "Counting missing alt attributes is not enough; quality and purpose matter too.",
    checklist: ["Classify image purpose", "Review functional images", "Flag complex graphics", "Document decorative patterns"]
  },
  {
    slug: "alt-text-for-linkedin-images",
    title: "Alt Text for LinkedIn Images",
    description: "How to make social posts more accessible with concise image descriptions.",
    audience: "social media managers",
    workflow: "Describe the key visual or chart takeaway before posting, especially for text-heavy graphics.",
    pitfall: "Screenshots of text need a usable summary, not a vague image description.",
    checklist: ["Summarize text graphics", "Describe charts clearly", "Mention people only when relevant", "Keep the post context in mind"]
  },
  {
    slug: "alt-text-for-email-newsletters",
    title: "Alt Text for Email Newsletters",
    description: "How newsletter teams can write alt text for blocked images and accessibility.",
    audience: "email marketers",
    workflow: "Write alt text that still communicates the image purpose when email clients block the image.",
    pitfall: "Promotional images often become blank boxes without useful alt text.",
    checklist: ["Describe the offer image", "Avoid overly long text", "Mention CTA graphics", "Test with images disabled"]
  },
  {
    slug: "alt-text-for-fashion-products",
    title: "Alt Text for Fashion Products",
    description: "How to describe clothing, accessories, and model photos for ecommerce.",
    audience: "fashion stores",
    workflow: "Mention garment type, color, material, fit, and visible styling when accurate.",
    pitfall: "Fashion galleries often repeat the product name without describing the view.",
    checklist: ["Mention color", "Describe fit or view", "Include material if visible", "Distinguish model and flat-lay shots"]
  },
  {
    slug: "alt-text-for-jewelry-products",
    title: "Alt Text for Jewelry Products",
    description: "How to write alt text for rings, necklaces, earrings, and close-up detail photos.",
    audience: "jewelry sellers",
    workflow: "Describe jewelry type, material, stone, shape, and close-up details that are visible.",
    pitfall: "Close-up images need specific detail, not just the product title repeated.",
    checklist: ["Name the jewelry type", "Mention visible material", "Describe stone or shape", "Differentiate scale photos"]
  },
  {
    slug: "alt-text-for-art-portfolios",
    title: "Alt Text for Art Portfolios",
    description: "How artists and portfolio sites can describe artwork images.",
    audience: "artists and designers",
    workflow: "Describe medium, subject, style, and important visual elements while keeping interpretation separate.",
    pitfall: "Overly poetic descriptions can miss concrete details that visitors need.",
    checklist: ["Mention medium", "Describe subject", "Include style when useful", "Avoid excessive interpretation"]
  },
  {
    slug: "alt-text-for-local-business-websites",
    title: "Alt Text for Local Business Websites",
    description: "How local businesses can describe team, service, office, and location images.",
    audience: "local business owners",
    workflow: "Connect each image to the page purpose, such as service proof, location context, or staff introduction.",
    pitfall: "Local pages often upload photos with camera filenames and no useful descriptions.",
    checklist: ["Describe the service shown", "Mention location context when visible", "Use staff names carefully", "Avoid keyword-stuffed city lists"]
  },
  {
    slug: "alt-text-for-course-websites",
    title: "Alt Text for Course Websites",
    description: "How education sites can describe lesson images, diagrams, and screenshots.",
    audience: "course creators",
    workflow: "Describe what the learner needs to understand from the image at that point in the lesson.",
    pitfall: "A diagram may need a short alt attribute plus a longer explanation in the lesson content.",
    checklist: ["Match lesson objective", "Describe diagrams", "Summarize screenshots", "Add long explanations for complex visuals"]
  },
  {
    slug: "alt-text-for-travel-blogs",
    title: "Alt Text for Travel Blogs",
    description: "How travel bloggers can describe destinations, landmarks, and itinerary photos.",
    audience: "travel bloggers",
    workflow: "Mention the place, visible landmark, activity, or scene when it is relevant to the article.",
    pitfall: "Beautiful view is too vague for both readers and search engines.",
    checklist: ["Name the location", "Describe the scene", "Avoid generic adjectives", "Use context from the itinerary"]
  },
  {
    slug: "alt-text-for-food-blogs",
    title: "Alt Text for Food Blogs",
    description: "How to describe recipe steps, finished dishes, and ingredient photos.",
    audience: "food bloggers",
    workflow: "Describe the recipe stage, ingredient, or finished dish shown in the image.",
    pitfall: "Repeating the recipe title for every step image misses useful process details.",
    checklist: ["Name the dish", "Describe the step", "Mention texture when visible", "Use captions for extra cooking notes"]
  },
  {
    slug: "alt-text-for-medical-clinic-websites",
    title: "Alt Text for Medical Clinic Websites",
    description: "How clinics can describe service, staff, facility, and patient education images.",
    audience: "clinic website teams",
    workflow: "Keep descriptions factual and avoid implying medical outcomes that are not visible.",
    pitfall: "Healthcare imagery needs careful wording and should avoid unsupported claims.",
    checklist: ["Describe visible setting", "Avoid diagnosis claims", "Use staff names only when appropriate", "Summarize educational diagrams"]
  },
  {
    slug: "alt-text-for-event-photography",
    title: "Alt Text for Event Photography",
    description: "How to describe conference, wedding, community, and brand event photos.",
    audience: "event marketers",
    workflow: "Mention the event type, visible activity, and important people or setting when relevant.",
    pitfall: "A gallery full of generic event photo descriptions is not useful.",
    checklist: ["Name the event type", "Describe the activity", "Mention notable context", "Avoid identifying private people unnecessarily"]
  },
  {
    slug: "alt-text-for-nonprofit-websites",
    title: "Alt Text for Nonprofit Websites",
    description: "How nonprofits can describe campaign, impact, and donation page images.",
    audience: "nonprofit teams",
    workflow: "Describe the visible action or community context without exaggerating impact claims.",
    pitfall: "Campaign images should be respectful and specific, not manipulative or vague.",
    checklist: ["Describe visible action", "Use respectful language", "Avoid unsupported claims", "Match donation page context"]
  },
  {
    slug: "alt-text-for-app-store-screenshots",
    title: "Alt Text for App Store Screenshots",
    description: "How to describe app screenshots for landing pages, docs, and product updates.",
    audience: "app marketers",
    workflow: "Describe the app screen and user benefit shown in the screenshot.",
    pitfall: "Do not list every UI control; focus on the feature or state the screenshot communicates.",
    checklist: ["Name the screen", "Mention feature state", "Keep UI details selective", "Use nearby copy for full explanation"]
  },
  {
    slug: "alt-text-for-ai-generated-images",
    title: "Alt Text for AI-Generated Images",
    description: "How to write useful alt text for synthetic images and generated visuals.",
    audience: "AI content creators",
    workflow: "Describe the generated visual as it appears, and avoid claiming real-world facts that are not true.",
    pitfall: "Generated images can look realistic, so alt text should not imply the scene is a real photograph unless it is.",
    checklist: ["Describe visible content", "Avoid false real-world claims", "Mention stylized artwork when useful", "Review for hallucinated details"]
  }
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
