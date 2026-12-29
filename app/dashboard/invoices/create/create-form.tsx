"use client";

import { useActionState } from "react";
import { createInvoice, type State } from "@/lib/actions";

export default function CreateForm({
  customers,
}: {
  customers: { id: string; name: string }[];
}) {
  const initialState: State = {};
  const [state, formAction, pending] = useActionState(createInvoice, initialState);

  return (
    <form action={formAction}>
      <label htmlFor="customerId">Customer</label>
      <select
        id="customerId"
        name="customerId"
        key={String(state.values?.customerId)}
        defaultValue={String(state.values?.customerId ?? "")}
        aria-describedby="customer-error"
      >
        <option value="" disabled>Select a customer</option>
        {customers.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>
      <div id="customer-error" aria-live="polite" aria-atomic="true">
        {state.errors?.customerId?.map((e) => <p key={e}>{e}</p>)}
      </div>

      <label htmlFor="amount">Amount</label>
      <input
        id="amount"
        name="amount"
        type="number"
        step="0.01"
        defaultValue={String(state.values?.amount ?? "")}
        aria-describedby="amount-error"
      />
      <div id="amount-error" aria-live="polite" aria-atomic="true">
        {state.errors?.amount?.map((e) => <p key={e}>{e}</p>)}
      </div>

      <label htmlFor="status">Status</label>
      <select
        id="status"
        name="status"
        key={`status-${state.values?.status}`}
        defaultValue={String(state.values?.status ?? "pending")}
        aria-describedby="status-error"
      >
        <option value="pending">Pending</option>
        <option value="paid">Paid</option>
      </select>
      <div id="status-error" aria-live="polite" aria-atomic="true">
        {state.errors?.status?.map((e) => <p key={e}>{e}</p>)}
      </div>

      <p aria-live="polite">{state.message}</p>
      <button type="submit" disabled={pending}>Create</button>
    </form>
  );
}
