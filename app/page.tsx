"use client";

import { useState } from "react";

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const startCheckout = async () => {
    setIsLoading(true);
    setMessage(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST"
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error?.message ?? "Failed to create checkout session.");
      }

      const data = await response.json();
      window.location.href = data.url;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unexpected error.";
      setMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="flex flex-col gap-6">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          ProjectBUILD
        </p>
        <h1 className="text-4xl font-bold text-slate-900">
          Next.js starter with Stripe + Prisma
        </h1>
        <p className="text-lg text-slate-600">
          Use this project as a base for subscriptions or one-time payments. Configure your
          Stripe keys and price ID to get started.
        </p>
      </header>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Launch a checkout session</h2>
        <p className="mt-2 text-slate-600">
          Clicking the button will call the Next.js API route and redirect to Stripe Checkout.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={startCheckout}
            disabled={isLoading}
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {isLoading ? "Creating session..." : "Start Checkout"}
          </button>
          <a
            className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:border-slate-400"
            href="https://stripe.com/docs"
            target="_blank"
            rel="noreferrer"
          >
            Read Stripe docs
          </a>
        </div>
        {message ? (
          <p className="mt-4 text-sm text-rose-600">{message}</p>
        ) : null}
      </div>
    </section>
  );
}
