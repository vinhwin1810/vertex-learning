"use client";

import { useEffect, useId, useState } from "react";
import { Icon } from "./icon";
import { SearchField, SelectField } from "./primitives";

export function FieldSpecimens() {
  const searchId = useId();
  const selectId = useId();

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        document.getElementById(searchId)?.focus();
      }
    }

    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, [searchId]);

  return (
    <>
      <label htmlFor={searchId}>Search / Text Input</label>
      <SearchField id={searchId} placeholder="Search anything…" aria-keyshortcuts="Control+K Meta+K" />
      <label htmlFor={selectId}>Select</label>
      <SelectField id={selectId} defaultValue="relevance">
        <option value="relevance">Most Relevant</option>
        <option value="recent">Newest</option>
        <option value="title">Title A–Z</option>
      </SelectField>
    </>
  );
}

const pageCount = 8;

export function PaginationSpecimen() {
  const [page, setPage] = useState(1);
  const start = Math.min(Math.max(page - 1, 1), pageCount - 2);
  const pages = [start, start + 1, start + 2];

  return (
    <nav className="vertex-pagination" aria-label="Pagination example">
      <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)}>
        <Icon name="left" />
      </button>
      {start > 1 && <button type="button" aria-label="Page 1" onClick={() => setPage(1)}>1</button>}
      {start > 2 && <span aria-hidden="true">…</span>}
      {pages.map((number) => (
        <button key={number} type="button" aria-label={`Page ${number}`}
          aria-current={page === number ? "page" : undefined} onClick={() => setPage(number)}>
          {number}
        </button>
      ))}
      {start + 2 < pageCount - 1 && <span aria-hidden="true">…</span>}
      {start + 2 < pageCount && <button type="button" aria-label="Page 8" onClick={() => setPage(pageCount)}>{pageCount}</button>}
      <button type="button" aria-label="Next page" disabled={page === pageCount} onClick={() => setPage(page + 1)}>
        <Icon name="right" />
      </button>
    </nav>
  );
}
