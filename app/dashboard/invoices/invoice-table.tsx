import { getFilteredInvoices } from "@/lib/data";

export default async function InvoiceTable({ query, page }: { query: string; page: number }) {
  const invoices = await getFilteredInvoices(query, page);
  if (invoices.length === 0) return <p>No invoices found.</p>;

  return (
    <ul>
      {invoices.map((i) => (
        <li key={i.id}>{i.name}: {(i.amount / 100).toFixed(2)} ({i.status})</li>
      ))}
    </ul>
  );
}