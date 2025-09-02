"use client";
import Button from "./Button";

export default function Pagination({ page, pages, onChange }: { page: number; pages: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center gap-2">
      <Button onClick={() => onChange(Math.max(1, page - 1))} disabled={page === 1} className="px-3 py-2">Prev</Button>
      <span className="text-sm text-gray-400">Page {page} of {pages}</span>
      <Button onClick={() => onChange(Math.min(pages, page + 1))} disabled={page === pages} className="px-3 py-2">Next</Button>
    </div>
  );
}

