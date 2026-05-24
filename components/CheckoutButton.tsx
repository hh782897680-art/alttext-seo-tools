"use client";

import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";

export function CheckoutButton({
  provider,
  plan,
  children
}: {
  provider: "stripe" | "lemon";
  plan: string;
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function startCheckout() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ provider, plan })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Checkout is not configured yet.");
      }

      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout is not configured yet.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="checkout-wrap">
      <button className="button primary" type="button" onClick={startCheckout} disabled={loading}>
        {loading ? <Loader2 size={17} className="spin" /> : <ArrowRight size={17} />}
        {children}
      </button>
      {error ? <span className="checkout-error">{error}</span> : null}
    </div>
  );
}
