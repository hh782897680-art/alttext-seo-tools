export type ToolPageConfig = {
  title: string;
  description: string;
  audience: string;
  focus: string;
  examples: string[];
  introTitle: string;
  intro: string;
  bestFor: string[];
  steps: Array<{
    title: string;
    body: string;
  }>;
  tips: string[];
  faq: Array<{
    question: string;
    answer: string;
  }>;
};

export const toolPages: Record<string, ToolPageConfig> = {
  "ai-alt-text-generator": {
    title: "Alt Text Generator",
    description:
      "Generate clean alt text for product photos, blog visuals, screenshots, diagrams, and website images.",
    audience: "website owners, content editors, SEO teams, and small businesses",
    focus: "general website images",
    examples: ["homepage hero image", "blog illustration", "product photo", "team profile image"],
    introTitle: "One generator for everyday website images",
    intro:
      "Use this page when you need a quick, readable description for a mixed set of images. Add context such as the page topic, product name, or audience so the generated text matches how the image is used.",
    bestFor: [
      "Refreshing old media library images that have empty alt attributes.",
      "Creating a first draft before publishing a blog post or landing page.",
      "Writing consistent descriptions across product, editorial, and support content."
    ],
    steps: [
      {
        title: "Upload the image",
        body: "Choose a clear image file. The generator works best when the subject is visible and not heavily cropped."
      },
      {
        title: "Add page context",
        body: "Mention where the image appears, such as a pricing page, product page, tutorial, or team bio."
      },
      {
        title: "Review before publishing",
        body: "Copy the best version, then remove anything that does not match the image or page intent."
      }
    ],
    tips: [
      "Keep most alt text short enough to read in one breath.",
      "Describe the purpose of the image, not just the objects inside it.",
      "Use empty alt text for decorative dividers, background textures, and purely visual flourishes.",
      "Do not repeat a caption word for word if the caption already describes the image."
    ],
    faq: [
      {
        question: "Can I use this for any website image?",
        answer:
          "Yes. It is designed for common website images, including product photos, article visuals, screenshots, and marketing graphics."
      },
      {
        question: "Should every image have visible alt text?",
        answer:
          "Meaningful images should have useful alt text. Decorative images should usually use an empty alt attribute so screen readers can skip them."
      },
      {
        question: "Do I still need to edit the result?",
        answer:
          "Yes. Treat the output as a draft. Check details such as product names, visible text, and the role the image plays on the page."
      }
    ]
  },
  "shopify-alt-text-generator": {
    title: "Shopify Alt Text Generator",
    description:
      "Create alt text for Shopify product images, collection images, homepage banners, and store blog visuals.",
    audience: "Shopify merchants, ecommerce operators, and store SEO teams",
    focus: "product and collection pages",
    examples: ["organic cotton tote bag", "handmade ceramic mug", "skincare product bundle", "running shoe detail photo"],
    introTitle: "Alt text for product pages that need to sell clearly",
    intro:
      "Shopify stores often have many similar product photos. This page helps you write descriptions that distinguish angles, colors, materials, and product use without stuffing the same keyword into every image.",
    bestFor: [
      "Product gallery images with different angles, variants, colors, or materials.",
      "Collection images where the category and product type matter for shoppers.",
      "Store blog images that support buying guides, comparisons, and tutorials."
    ],
    steps: [
      {
        title: "Use the product name",
        body: "Add the product name or SKU family in the keyword field when it naturally identifies the item."
      },
      {
        title: "Mention the image angle",
        body: "Use context such as front view, lifestyle shot, size comparison, texture detail, or packaging photo."
      },
      {
        title: "Keep variants distinct",
        body: "Edit repeated outputs so blue, green, large, small, front, and back images do not all use the same sentence."
      }
    ],
    tips: [
      "Include color, material, and product type when those details help shoppers.",
      "Avoid repeating your store name in every alt attribute.",
      "For variant images, make each description specific to that variant.",
      "For lifestyle photos, describe the product in use rather than only the setting."
    ],
    faq: [
      {
        question: "Where do I add alt text in Shopify?",
        answer:
          "In Shopify admin, open a product, select a media item, and edit its alt text. Theme and app workflows may vary."
      },
      {
        question: "Should product alt text include keywords?",
        answer:
          "Use product terms when they describe the image naturally. Do not repeat long keyword strings across every product image."
      },
      {
        question: "Can I use this for collection images?",
        answer:
          "Yes. Add the collection name as context, then review the result so it describes the category image accurately."
      }
    ]
  },
  "wordpress-alt-text-generator": {
    title: "WordPress Alt Text Generator",
    description: "Draft alt text for WordPress media library images, blog posts, tutorials, landing pages, and screenshots.",
    audience: "WordPress bloggers, publishers, agencies, and small business owners",
    focus: "media library and blog content",
    examples: ["recipe step image", "local service page photo", "software screenshot", "travel blog image"],
    introTitle: "Clean up WordPress images before they become a backlog",
    intro:
      "WordPress sites collect images over time: featured images, screenshots, service photos, author headshots, and old uploads. This page helps editors create practical descriptions that fit the post or page where the image appears.",
    bestFor: [
      "Featured images that introduce a blog post topic.",
      "Tutorial screenshots where the visible interface matters.",
      "Local business photos on service, location, and about pages."
    ],
    steps: [
      {
        title: "Start from the post topic",
        body: "Add the title or section topic so the result matches the article rather than becoming a generic caption."
      },
      {
        title: "Handle screenshots carefully",
        body: "Mention the screen, state, or important visible action. Do not try to describe every pixel."
      },
      {
        title: "Update the media library",
        body: "Paste the edited description into the image alt text field, then reuse it when inserting the image into posts."
      }
    ],
    tips: [
      "Do not use the filename as alt text unless it is already descriptive.",
      "For recipe or tutorial steps, describe the step shown in the image.",
      "For charts or complex visuals, add a longer explanation in the page content.",
      "For decorative theme images, use empty alt text instead of forced descriptions."
    ],
    faq: [
      {
        question: "Is this for WordPress.com or self-hosted WordPress?",
        answer:
          "It works for both. The generated text is plain text that you paste into the alt text field."
      },
      {
        question: "Can I fix old images with this?",
        answer:
          "Yes, but do it in batches. Start with pages that already receive traffic or pages that show missing alt text in an audit."
      },
      {
        question: "Should featured images use the post title as alt text?",
        answer:
          "Not automatically. A post title may help as context, but the final alt text should describe the image itself."
      }
    ]
  },
  "product-image-alt-text-generator": {
    title: "Product Image Alt Text Generator",
    description: "Write clear product image alt text for ecommerce pages, catalogs, and marketplace listings.",
    audience: "online stores, marketplace sellers, and product marketers",
    focus: "ecommerce product photos",
    examples: ["front product photo", "lifestyle product image", "packaging detail", "before and after image"],
    introTitle: "Product descriptions for images, not just products",
    intro:
      "Product pages often show several images with different jobs: front view, close-up, lifestyle scene, size reference, packaging, and comparison. This page helps you describe what each image contributes to the buying decision.",
    bestFor: [
      "Main product images that need a clear object description.",
      "Close-up images showing material, texture, ingredients, or details.",
      "Lifestyle images showing product scale, use, or fit."
    ],
    steps: [
      {
        title: "Identify the image role",
        body: "Add context such as main image, detail image, lifestyle image, package image, or comparison image."
      },
      {
        title: "Add product attributes",
        body: "Mention important attributes like color, material, size, flavor, style, or model when they are visible."
      },
      {
        title: "Avoid repeating one sentence",
        body: "If a product has six images, each alt text should describe the specific view or detail shown."
      }
    ],
    tips: [
      "Use natural product names, not keyword lists.",
      "Describe visible attributes that influence purchase decisions.",
      "Skip phrases like best, cheap, premium, or sale unless they are visibly part of the image.",
      "For comparison images, describe what is being compared."
    ],
    faq: [
      {
        question: "Can I use the same alt text for every product image?",
        answer:
          "It is better to make each image specific. Repeating the same alt text across variants and angles is less useful for shoppers and search engines."
      },
      {
        question: "Should alt text include brand names?",
        answer:
          "Include a brand name when it helps identify the product and is accurate for the image."
      },
      {
        question: "Does this work for marketplace listings?",
        answer:
          "Yes. Use the generated text as a reference for marketplaces, product feeds, CMS fields, or image filenames."
      }
    ]
  },
  "seo-image-alt-text-generator": {
    title: "SEO Image Alt Text Generator",
    description:
      "Generate natural image alt text that supports image SEO without keyword stuffing.",
    audience: "SEO specialists, content marketers, and site owners",
    focus: "search-friendly image descriptions",
    examples: ["comparison graphic", "tutorial screenshot", "service page image", "case study chart"],
    introTitle: "Image SEO starts with useful descriptions",
    intro:
      "Search engines use surrounding text, filenames, page intent, and alt attributes to understand images. This page focuses on writing descriptions that help image relevance while still sounding natural to people.",
    bestFor: [
      "Refreshing image-heavy posts that already rank or receive impressions.",
      "Creating image descriptions for comparison pages, tutorials, and service pages.",
      "Improving filenames and alt text before publishing new content."
    ],
    steps: [
      {
        title: "Add the page topic",
        body: "Use the keyword field for the page topic, not a long list of target queries."
      },
      {
        title: "Keep it descriptive",
        body: "The best SEO alt text still reads like a useful image description."
      },
      {
        title: "Pair with a filename",
        body: "Use the generated filename idea when saving or replacing images in your CMS."
      }
    ],
    tips: [
      "Use one primary concept per image description.",
      "Avoid repeating exact-match keywords across every image on a page.",
      "Make screenshots and diagrams specific to the visible action or concept.",
      "Use surrounding headings and captions to support the image, not to duplicate the alt text."
    ],
    faq: [
      {
        question: "Does alt text directly improve rankings?",
        answer:
          "Alt text can help search engines understand images and can improve image search relevance, but it is only one part of image SEO."
      },
      {
        question: "How long should SEO alt text be?",
        answer:
          "There is no perfect fixed length. A concise sentence that accurately describes the image is usually better than a long keyword-heavy phrase."
      },
      {
        question: "Should I include my target keyword?",
        answer:
          "Include it only when it naturally describes the image and page. Forced keywords make the text less useful."
      }
    ]
  },
  "wcag-alt-text-generator": {
    title: "WCAG Alt Text Generator",
    description:
      "Create accessibility-aware image descriptions based on image purpose, page context, and visible content.",
    audience: "developers, designers, accessibility reviewers, and website owners",
    focus: "accessibility review workflows",
    examples: ["informative image", "functional image", "decorative image", "complex chart"],
    introTitle: "Alt text depends on image purpose",
    intro:
      "Accessibility-friendly alt text is not just a visual caption. The right text depends on whether the image is informative, functional, decorative, or complex. This page helps you draft a useful description, then decide whether text is needed at all.",
    bestFor: [
      "Auditing images that currently have empty, missing, or generic alt text.",
      "Drafting descriptions for informative images and functional image links.",
      "Identifying images that may need empty alt text or longer descriptions."
    ],
    steps: [
      {
        title: "Decide the image type",
        body: "Use context such as informative, decorative, functional, logo, chart, or screenshot."
      },
      {
        title: "Describe the purpose",
        body: "For accessibility, describe the information the image adds to the page, not only what it looks like."
      },
      {
        title: "Add human review",
        body: "Check the output against the page. Automated text is a draft, not a compliance guarantee."
      }
    ],
    tips: [
      "Decorative images usually need empty alt text.",
      "Images that act as links or buttons should describe the action or destination.",
      "Charts and infographics often need a visible summary or long description nearby.",
      "Avoid starting every description with image of or picture of."
    ],
    faq: [
      {
        question: "Does this guarantee WCAG compliance?",
        answer:
          "No. It helps draft accessibility-aware text, but compliance depends on the full page, image purpose, implementation, and review."
      },
      {
        question: "What if an image is decorative?",
        answer:
          "Use an empty alt attribute for decorative images so assistive technology can skip them."
      },
      {
        question: "How should I handle charts?",
        answer:
          "Use short alt text for the chart identity, then include the key findings or data in nearby page content."
      }
    ]
  },
  "etsy-image-alt-text-generator": {
    title: "Etsy Image Alt Text Generator",
    description: "Draft image descriptions and SEO-friendly filenames for Etsy listing photos, mockups, and digital products.",
    audience: "Etsy sellers, handmade shop owners, and print-on-demand creators",
    focus: "marketplace listing images",
    examples: ["wedding invitation mockup", "digital planner cover", "sticker sheet", "handmade necklace photo"],
    introTitle: "Make listing images easier to describe",
    intro:
      "Etsy sellers often work with mockups, handmade item photos, printable files, and variation images. This page helps you create clear descriptions that identify the product and visible style without turning the alt text into a tag list.",
    bestFor: [
      "Listing photos for handmade, vintage, printable, and print-on-demand products.",
      "Mockups that show a design on a shirt, mug, wall art print, or planner page.",
      "Image filenames for organizing product photos before uploading."
    ],
    steps: [
      {
        title: "Name the product type",
        body: "Use the keyword field for the item type, such as wedding invitation, sticker sheet, printable planner, or silver necklace."
      },
      {
        title: "Add visual style",
        body: "Mention visible style details such as floral, minimalist, boho, modern, pastel, gold, or rustic when accurate."
      },
      {
        title: "Keep tags separate",
        body: "Use Etsy tags for keyword coverage. Use alt text to describe the image clearly."
      }
    ],
    tips: [
      "Describe what the listing photo actually shows, including mockup context.",
      "Do not paste all 13 Etsy tags into alt text.",
      "Use filenames that help you identify products in your own workflow.",
      "For digital products, mention that the image shows a preview or mockup when appropriate."
    ],
    faq: [
      {
        question: "Is this the same as an Etsy tag generator?",
        answer:
          "No. This page is for image descriptions and filenames. Tags are a separate Etsy SEO field and should be handled differently."
      },
      {
        question: "Can I use this for digital downloads?",
        answer:
          "Yes. Add context such as printable wall art, digital planner, SVG bundle, or invitation template so the result fits the listing."
      },
      {
        question: "Should I include style words?",
        answer:
          "Include style words when they are visible and useful, such as minimalist, floral, rustic, watercolor, or modern."
      }
    ]
  }
};
