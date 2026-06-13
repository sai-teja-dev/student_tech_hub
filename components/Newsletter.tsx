"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  }

  return (
    <section className="section-padding bg-secondary/50" aria-labelledby="newsletter-heading">
      <div className="container-main">
        <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-white p-8 text-center sm:p-10">
          <h2 id="newsletter-heading" className="text-2xl font-bold text-text sm:text-3xl">
            Get Student Tech Picks in Your Inbox
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
            Practical buying guides, budget-friendly picks, and study setup tips — no spam,
            just useful recommendations.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setStatus("idle");
              }}
              placeholder="you@university.edu"
              className="flex-1 rounded-lg border border-border px-4 py-3 text-sm text-text placeholder:text-text-muted"
              required
            />
            <button
              type="submit"
              className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-text hover:bg-primary-dark"
            >
              Subscribe
            </button>
          </form>

          {status === "success" && (
            <p className="mt-4 text-sm text-text" role="status">
              Thanks for subscribing. We will send helpful updates soon.
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 text-sm text-red-600" role="alert">
              Please enter a valid email address.
            </p>
          )}

          <p className="mt-4 text-xs text-text-muted">
            By subscribing, you agree to receive emails from StudentTechHub. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
