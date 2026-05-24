# AltText SEO Tools

这是一个英文工具站 MVP，定位是：

**Free AI Alt Text Generator for SEO, ADA, WCAG, Shopify and WordPress**

## 已完成

- 首页工具站
- AI Alt Text Generator
- 批量图片上传
- 普通 CSV 导出
- Shopify CSV 导出
- 邮箱登录演示和免费额度
- 基础 API 限流
- Pricing 页面和 Stripe / Lemon Squeezy checkout 入口
- `/blog` 和 30 篇长尾文章
- FAQ Schema
- SoftwareApplication Schema
- 无 OpenAI API Key 时的 demo 模式
- OpenAI API Key 配置后可真实识别图片
- SEO 长尾页面
- sitemap.xml
- robots.txt
- 预留后续工具页面

## 本地运行

```bash
npm install
npm run dev
```

打开：

```text
http://localhost:3000
```

## 接入真正的 AI 图片识别

复制环境变量示例：

```bash
cp .env.example .env.local
```

然后填写：

```text
OPENAI_API_KEY=你的 OpenAI API Key
OPENAI_MODEL=gpt-4.1-mini
NEXT_PUBLIC_SITE_URL=https://你的域名.com
NEXT_PUBLIC_FREE_GENERATION_LIMIT=5
FREE_GENERATION_LIMIT=5
RATE_LIMIT_REQUESTS=12
RATE_LIMIT_WINDOW_SECONDS=600
STRIPE_CHECKOUT_URL=https://buy.stripe.com/your-checkout-link
LEMON_SQUEEZY_CHECKOUT_URL=https://your-store.lemonsqueezy.com/checkout/buy/your-variant
```

没有 `OPENAI_API_KEY` 时，网站会自动使用 demo 模式，方便先上线和调试。

## 登录、额度和支付

当前版本适合 MVP：

- 前端用邮箱登录演示免费额度
- API 端也按邮箱记录免费额度
- API 端按 IP 做基础限流
- Pricing 页面按钮会请求 `/api/billing/checkout`
- 填入 `STRIPE_CHECKOUT_URL` 或 `LEMON_SQUEEZY_CHECKOUT_URL` 后，按钮会跳转到真实 checkout

正式商业化后，建议接数据库和 Auth 服务，避免用户清空浏览器数据绕过额度。

## 推荐上线方式

最适合新手的是 Vercel：

1. 把项目上传到 GitHub
2. 登录 Vercel
3. Import GitHub Repository
4. 在 Environment Variables 填入 `OPENAI_API_KEY`
5. 部署完成后，把域名绑定到 Vercel

## 第一批 SEO 页面

当前已经做好：

- `/ai-alt-text-generator`
- `/shopify-alt-text-generator`
- `/wordpress-alt-text-generator`
- `/product-image-alt-text-generator`
- `/seo-image-alt-text-generator`
- `/wcag-alt-text-generator`
- `/etsy-image-alt-text-generator`

## Blog 长尾页面

当前已经有 `/blog` 和 30 篇长尾文章，覆盖 Shopify、WordPress、Etsy、产品图、WCAG、行业图片、CSV 工作流等关键词方向。

## 下一步建议

优先添加：

1. 批量图片 alt text 生成
2. CSV 导出
3. WCAG Color Contrast Checker
4. AI Crawler Checker
5. Schema Markup Generator
6. Affiliate 推荐模块
7. Google AdSense 预留广告位

## 重要提醒

AI 生成的 alt text 只能作为辅助，不应声明“保证 ADA/WCAG 法律合规”。正式网站文案中也应保留类似免责声明。
