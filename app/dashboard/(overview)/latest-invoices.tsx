import { getLatestInvoices } from "@/lib/data";

export default async function LatestInvoices() {
    const invoices = await getLatestInvoices();
    return (
        <>
            <h2>Latest invoices</h2>
            <ul>
                {invoices.map((invoice) => (
                    <li key={invoice.id}>
                        {invoice.name}: {(invoice.amount / 100).toFixed(2)}
                    </li>
                ))}
            </ul>
        </>
    );
}