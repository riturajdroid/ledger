import { getLatestInvoices, getInvoiceCount, getPendingTotal } from "@/lib/data";

export default async function DashboardPage() {
  console.time("dashboard data");
  //sequential fetching of data (waterfall)
//   const invoices = await getLatestInvoices();//1sec
//   const count = await getInvoiceCount();//1sec
//   const pendingTotal = await getPendingTotal();//1sec
//total time: 3sec  

  //parallel fetching of data (faster)
  const [invoices, count, pendingTotal] = await Promise.all([
    getLatestInvoices(),
    getInvoiceCount(),
    getPendingTotal()
  ]);//combined time: 1sec. also , if one of the promises fails, the others will be cancelled and the error will be thrown
  console.timeEnd("dashboard data");

  return (
    <main>
      <h1>Dashboard</h1>
      <p>Total invoices: {count}</p>

      <h2>Latest invoices</h2>
      <ul>
        {invoices.map((invoice) => (
          <li key={invoice.id}>
            {invoice.name}: {(invoice.amount / 100).toFixed(2)}
          </li>
        ))}
      </ul>
      <p>Pending total: ${(pendingTotal / 100).toFixed(2)}</p>
    </main>
  );
}

export const dynamic = "force-dynamic";