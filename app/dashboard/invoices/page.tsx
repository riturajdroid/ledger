import { Suspense } from "react";
import InvoiceTable from "./invoice-table";
import Search from "./search";
import Pagination from "./pagination";
import { getInvoicePages } from "@/lib/data";
import Link from "next/link";

export default async function InvoicesPage({
    searchParams,
}: {
    searchParams: Promise<{ query?: string; page?: string }>;
}) {
    const params = await searchParams;
    const query = params.query || "";
    const totalPages = await getInvoicePages(query);
    const requested = Math.max(1, Math.floor(Number(params.page)) || 1);
    const page = Math.min(requested, Math.max(1, totalPages));

    return (
        <main>
            <h1>Invoices</h1>
            <Search />
            <Pagination totalPages={totalPages} />
            <Suspense key={`${query}-${page}`} fallback={<p>Loading...</p>}>
                <InvoiceTable query={query} page={page} />
            </Suspense>
            <Link href="/dashboard/invoices/create">New invoice</Link>
        </main>
    );
}