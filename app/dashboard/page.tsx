import { getLatestInvoices, getInvoiceCount, getPendingTotal } from "@/lib/data";

export default async function DashboardPage(
  {
  searchParams,
}: {
  searchParams: Promise<{ name?: string }>;
}
) {
  console.time("dashboard data");
  //sequential fetching of data (waterfall)
//   const invoices = await getLatestInvoices();//1sec
//   const count = await getInvoiceCount();//1sec
//   const pendingTotal = await getPendingTotal();//1sec
//total time: 3sec  

  //parallel fetching of data (faster)
  const [params,invoices, count, pendingTotal] = await Promise.all([
    searchParams,
    getLatestInvoices(),
    getInvoiceCount(),
    getPendingTotal()
  ]);
  console.timeEnd("dashboard data");

  const name=params.name || "guest";
  // Dynamic because this page reads searchParams (only known at request time)
  return (
    <main>
      <h1>hello {name}</h1>
      <p>Rendered at: {new Date().toLocaleTimeString()}</p>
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

// export const revalidate = 10;