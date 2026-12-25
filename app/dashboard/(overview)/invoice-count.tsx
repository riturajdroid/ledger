import {getInvoiceCount} from "@/lib/data";

export default async function InvoiceCount() {
    const count = await getInvoiceCount();
    return <p>Total invoices: {count}</p>;
}