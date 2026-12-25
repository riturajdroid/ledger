import { Suspense } from "react";
import Loading from "./loading";
import PendingTotal from "./pending-total";
import LatestInvoices from "./latest-invoices";
import InvoiceCount from "./invoice-count";

export default async function DashboardPage(
  {
    searchParams,
  }: {
    searchParams: Promise<{ name?: string }>;
  }
) {
  const params = await searchParams;

  const name = params.name || "guest";
  return (
    <main>
      <h1>hello {name}</h1>
      <p>Rendered at: {new Date().toLocaleTimeString()}</p>
      <h1>Dashboard</h1>
      <Suspense fallback={<p>Loading invoice count...</p>}>
        <InvoiceCount />
      </Suspense>
      <Suspense fallback={<p>Loading latest invoices...</p>}>
        <LatestInvoices />
      </Suspense>
      <Suspense fallback={<p>Loading pending total...</p>}>
        <PendingTotal />
      </Suspense>
    </main>
  );
}

