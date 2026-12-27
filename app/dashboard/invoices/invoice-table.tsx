import { deleteInvoice } from "@/lib/actions";
import { getFilteredInvoices } from "@/lib/data";
import Link from "next/link";

export default async function InvoiceTable({ query, page }: { query: string; page: number }) {
  const invoices = await getFilteredInvoices(query, page);
  if (invoices.length === 0) return <p>No invoices found.</p>;

  return (
    <ul>
      {invoices.map((i) => (
        <li key={i.id}>
          {i.name}: {(i.amount / 100).toFixed(2)} ({i.status})
          <Link href={`/dashboard/invoices/${i.id}/edit`}>Edit</Link>
          <form action={deleteInvoice.bind(null, i.id)}>
            <button type="submit">Delete</button>
          </form>
        </li>
      ))}
    </ul>
  );
}