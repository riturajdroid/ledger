"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import sql from "@/lib/db";

const InvoiceSchema = z.object({
    customerId: z.uuid(),
    amount: z.coerce.number().positive(),
    status: z.enum(["pending", "paid"]),
});

export async function createInvoice(formData: FormData) {
    const { customerId, amount, status } = InvoiceSchema.parse(
        Object.fromEntries(formData)
    );
    const cents = Math.round(amount * 100);

    await sql`
    INSERT INTO invoices (customer_id, amount, status, date)
    VALUES (${customerId}, ${cents}, ${status}, current_date)`;

    revalidatePath("/dashboard/invoices");
    redirect("/dashboard/invoices");
}

export async function deleteInvoice(id: string) {
    await sql`DELETE FROM invoices WHERE id = ${z.uuid().parse(id)}`;
    revalidatePath("/dashboard/invoices");
}

export async function updateInvoice(id: string, formData: FormData) {
    const { customerId, amount, status } = InvoiceSchema.parse(
        Object.fromEntries(formData)
    );
    const cents = Math.round(amount * 100);
    await sql`
    UPDATE invoices
    SET customer_id = ${customerId}, amount = ${cents}, status = ${status}
    WHERE id = ${z.uuid().parse(id)}
  `;
    revalidatePath("/dashboard/invoices");
    redirect("/dashboard/invoices");

}