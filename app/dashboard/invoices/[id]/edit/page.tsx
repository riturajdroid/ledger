import { updateInvoice } from "@/lib/actions";
import { getCustomers, getInvoiceById } from "@/lib/data";

export default async function EditInvoicePage(props: {
    params: Promise<{ id: string }>;
}) {
    const params = await props.params;
    const invoiceId = params.id;
    const [invoice, customers] = await Promise.all([
        getInvoiceById(invoiceId),
        getCustomers()
    ]);
    if (!invoice) return <p>Invoice not found.</p>;
    //prefill the form using defaultValue
    const updateInvoiceWithId = updateInvoice.bind(null, invoice.id);
    return (
        <form action={updateInvoiceWithId}>
            <select name="customerId" defaultValue={invoice.customer_id}>
                {customers.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                ))}
            </select>
            <input name="amount" type="number" step="0.01" min="0.01" defaultValue={invoice.amount / 100} required />
            <select name="status" defaultValue={invoice.status}>
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
            </select>
            <button type="submit">Update Invoice</button>
        </form>
    );
}