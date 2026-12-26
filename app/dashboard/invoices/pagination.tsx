"use client"

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export default function Pagination({ totalPages }: { totalPages: number }) {
    const pathname = usePathname(); // Gets the current URL path without query parameters (e.g., /invoices)
    const searchParams = useSearchParams(); // Reads the current URL query parameters (e.g., ?query=paid&page=2)
    const rawPage = Math.floor(Number(searchParams.get("page"))) || 1;
    const page = Math.min(Math.max(1, rawPage), totalPages);
    const createPageURL = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams);
        params.set("page", String(pageNumber));
        return `${pathname}?${params}`;
    };
    const numberOfPages = totalPages;
    if (totalPages === 0) {
        return null;
    }

    return(
    <div className="flex items-center gap-4">
      {page > 1 && <Link href={createPageURL(page - 1)}>Previous</Link>}

      <span>
        Page {page} of {totalPages}
      </span>

      {page < totalPages && <Link href={createPageURL(page + 1)}>Next</Link>}
    </div>
  );
}