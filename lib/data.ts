import sql from "@/lib/db";

// fake slowness so the waterfall is visible (remove later)
const delay = (ms = 1000) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getLatestInvoices() {
  await delay();
  return sql<{ id: string; name: string; amount: number }[]>`
    SELECT invoices.id, customers.name, invoices.amount
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    ORDER BY invoices.date DESC
    LIMIT 5`;
}

export async function getInvoiceCount() {
  await delay();
  const [row] = await sql<{ count: number }[]>`
    SELECT COUNT(*)::int AS count FROM invoices`;
  return row.count;
}

export async function getPendingTotal(){
    await delay(3000);
    const [row] = await sql<{ total: number }[]>`
    SELECT COALESCE(SUM(amount), 0)::int AS total
    FROM invoices WHERE status = 'pending'
    `;
    return row.total;
}