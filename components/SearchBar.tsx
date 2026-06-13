"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type SearchBarProps = {
  placeholder?: string;
  className?: string;
};

export default function SearchBar({
  placeholder = "Search guides and topics...",
  className = "",
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/blog?q=${encodeURIComponent(trimmed)}`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className={className} role="search">
      <label htmlFor="site-search" className="sr-only">
        Search
      </label>
      <div className="flex gap-2">
        <input
          id="site-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm text-text placeholder:text-text-muted focus:border-primary"
        />
        <button
          type="submit"
          className="shrink-0 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-text hover:bg-primary-dark"
        >
          Search
        </button>
      </div>
    </form>
  );
}
