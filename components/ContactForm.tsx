"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("success");
    (event.target as HTMLFormElement).reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-border bg-white p-6 sm:p-8"
      aria-label="Contact form"
    >
      <div className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-text">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-1 w-full rounded-lg border border-border px-4 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-text">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-lg border border-border px-4 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-text">
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            className="mt-1 w-full rounded-lg border border-border px-4 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-text">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="mt-1 w-full rounded-lg border border-border px-4 py-2.5 text-sm"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-text hover:bg-primary-dark"
      >
        Send Message
      </button>

      {status === "success" && (
        <p className="mt-4 text-center text-sm text-text" role="status">
          Thank you for your message. We will respond as soon as possible.
        </p>
      )}

      <p className="mt-4 text-xs text-text-muted">
        This form is for demonstration. Connect a backend or form service before production use.
      </p>
    </form>
  );
}
