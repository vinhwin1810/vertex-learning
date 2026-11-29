"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import { SearchField } from "@/components/vertex/primitives";

export function HomeSearch() {
  const searchId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        input.current?.focus();
      }
    }

    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(Boolean(input.current?.value.trim()));
  }

  return (
    <form className="vertex-home-search" role="search" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor={searchId}>Search your learning</label>
      <SearchField id={searchId} ref={input} enterKeyHint="search" placeholder="Ask anything about your learning..."
        aria-keyshortcuts="Control+K Meta+K" onChange={() => setSubmitted(false)} />
      <button className="sr-only focus:not-sr-only" type="submit">Search</button>
      <div role="status">
        {submitted && <p>Lesson search is unavailable. <a href="#courses">Browse the courses</a></p>}
      </div>
    </form>
  );
}
