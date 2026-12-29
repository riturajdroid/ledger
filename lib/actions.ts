"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import sql from "@/lib/db";
import { auth } from "@/auth";

const InvoiceSchema = z.object({
  customerId: z.uuid({ error: "Select a customer." }),
  amount: z.coerce.number().gt(0, { error: "Enter an amount above 0." }),
  status: z.enum(["pending", "paid"], { error: "Select a status." }),
});

export type State = {
  message?: string;
  errors?: { customerId?: string[]; amount?: string[]; status?: string[] };
  values?: Record<string, FormDataEntryValue>;
};

export async function createInvoice(
  prevState: State,
  formData: FormData
): Promise<State> {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
  const values = Object.fromEntries(formData);
  const result = InvoiceSchema.safeParse(values);

  if (!result.success) {
    return {
      message: "Fix the fields below.",
      errors: z.flattenError(result.error).fieldErrors,
      values,
    };
  }

  const { customerId, amount, status } = result.data;

  try {
    await sql`
      INSERT INTO invoices (customer_id, amount, status, date)
      VALUES (${customerId}, ${Math.round(amount * 100)}, ${status}, current_date)`;
  } catch (error) {
    console.error(error);
    return { message: "Could not create invoice.", values };
  }

  revalidatePath("/dashboard/invoices");
  redirect("/dashboard/invoices");
}

export async function deleteInvoice(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
    // throw new Error("test")//throws an error
    try {
        await sql`DELETE FROM invoices WHERE id = ${z.uuid().parse(id)}`;
    } catch (error) {
        console.error(error);
        throw new Error("Could not delete invoice");
    }
    revalidatePath("/dashboard/invoices");
}

export async function updateInvoice(
  id: string,
  prevState: State,
  formData: FormData
): Promise<State> {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
  const rawValues = Object.fromEntries(formData);
  const parsed = InvoiceSchema.safeParse(rawValues);

  if (!parsed.success) {
    return {
      errors: z.flattenError(parsed.error).fieldErrors,
      values: rawValues,
      message: "Missing fields. Failed to update invoice.",
    };
  }

  const { customerId, amount, status } = parsed.data;
  const cents = Math.round(amount * 100);

  try {
    await sql`
      UPDATE invoices
      SET customer_id = ${customerId}, amount = ${cents}, status = ${status}
      WHERE id = ${z.uuid().parse(id)}
    `;
  } catch (error) {
    console.error(error);
    return {
      values: rawValues,
      message: "Database error: Could not update invoice.",
    };
  }

  revalidatePath("/dashboard/invoices");
  redirect("/dashboard/invoices");
}
