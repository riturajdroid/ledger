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

const PAGE_SIZE = 6;

export async function getFilteredInvoices(query: string, page: number) {
  await delay();
  const term = `%${query}%`;
  return sql<{ id: string; name: string; amount: number; status: string }[]>`
    SELECT invoices.id, customers.name, invoices.amount, invoices.status
    FROM invoices JOIN customers ON invoices.customer_id = customers.id
    WHERE customers.name ILIKE ${term} OR invoices.status ILIKE ${term}
    ORDER BY invoices.date DESC, invoices.id
    LIMIT ${PAGE_SIZE} OFFSET ${(page - 1) * PAGE_SIZE}`;
}

export async function getInvoicePages(query: string) {
  const term = `%${query}%`;
  const [row] = await sql<{ count: number }[]>`
    SELECT COUNT(*)::int AS count
    FROM invoices JOIN customers ON invoices.customer_id = customers.id
    WHERE customers.name ILIKE ${term} OR invoices.status ILIKE ${term}`;
  return Math.ceil(row.count / PAGE_SIZE);
}

export async function getCustomers() {
  return sql<{ id: string; name: string }[]>`
    SELECT id, name FROM customers ORDER BY name`;
}

export async function getInvoiceById(id: string) {
  const [invoice] = await sql<
    { id: string; customer_id: string; amount: number; status: "pending" | "paid" }[]
  >`SELECT id, customer_id, amount, status FROM invoices WHERE id = ${id}`;
  return invoice;
}