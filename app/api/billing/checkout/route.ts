import { NextResponse } from "next/server";

const checkoutUrls = {
  stripe: process.env.STRIPE_CHECKOUT_URL,
  lemon: process.env.LEMON_SQUEEZY_CHECKOUT_URL
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const provider = body?.provider === "lemon" ? "lemon" : "stripe";
  const plan = typeof body?.plan === "string" ? body.plan : "pro";
  const checkoutUrl = checkoutUrls[provider];

  if (!checkoutUrl) {
    return NextResponse.json(
      {
        error: `${provider === "stripe" ? "Stripe" : "Lemon Squeezy"} checkout is not configured yet. Add the checkout URL in your environment variables.`,
        plan
      },
      { status: 501 }
    );
  }

  return NextResponse.json({
    provider,
    plan,
    url: checkoutUrl
  });
}
