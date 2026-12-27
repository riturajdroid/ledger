import { createInvoice } from "@/lib/actions";
import { getCustomers } from "@/lib/data";

export const dynamic = "force-dynamic"; // keep the customer list current

export default async function CreateInvoicePage() {
  const customers = await getCustomers();

  return (
    <form action={createInvoice}>
      <select name="customerId" required>
        {customers.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
      <input name="amount" type="number" step="0.01" min="0.01" required />
      <select name="status">
        <option value="pending">Pending</option>
        <option value="paid">Paid</option>
      </select>
      <button type="submit">Create</button>
    </form>
  );
}