"use client";

import { useActionState } from "react";
import { updateInvoice, type State } from "@/lib/actions";

type Props = {
  invoice: { id: string; customer_id: string; amount: number; status: "pending" | "paid" };
  customers: { id: string; name: string }[];
};

export default function EditForm({ invoice, customers }: Props) {
  const initialState: State = {};
  const [state, formAction, pending] = useActionState(
    updateInvoice.bind(null, invoice.id),
    initialState
  );

  // what the user last submitted, otherwise the saved value
  const value = (name: string, saved: string | number) =>
    String(state.values?.[name] ?? saved);

  const errorFor = (name: "customerId" | "amount" | "status") => (
    <div id={`${name}-error`} aria-live="polite">
      {state.errors?.[name]?.map((e) => <p key={e}>{e}</p>)}
    </div>
  );

  const customerId = value("customerId", invoice.customer_id);
  const status = value("status", invoice.status);

  return (
    <form action={formAction}>
      <label htmlFor="customerId">Customer</label>
      <select id="customerId" name="customerId" key={customerId}
        defaultValue={customerId} aria-describedby="customerId-error">
        {customers.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
      {errorFor("customerId")}

      <label htmlFor="amount">Amount</label>
      <input id="amount" name="amount" type="number" step="0.01"
        defaultValue={value("amount", invoice.amount / 100)}
        aria-describedby="amount-error" />
      {errorFor("amount")}

      <label htmlFor="status">Status</label>
      <select id="status" name="status" key={`status-${status}`}
        defaultValue={status} aria-describedby="status-error">
        <option value="pending">Pending</option>
        <option value="paid">Paid</option>
      </select>
      {errorFor("status")}

      <p aria-live="polite">{state.message}</p>
      <button type="submit" disabled={pending}>
        {pending ? "Updating..." : "Update"}
      </button>
    </form>
  );
}