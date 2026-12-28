import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h2>Invoice not found</h2>
      <Link href="/dashboard/invoices">Back to invoices</Link>
    </main>
  );
}