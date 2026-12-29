import { notFound } from "next/navigation";
import { z } from "zod";
import { getCustomers, getInvoiceById } from "@/lib/data";
import EditForm from "./edit-form";

export default async function EditInvoicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();

  const [invoice, customers] = await Promise.all([
    getInvoiceById(id),
    getCustomers(),
  ]);
  if (
    !invoice ||
    (invoice.status !== "pending" && invoice.status !== "paid")
  ) {
    notFound();
  }

  return (
    <EditForm
      invoice={{ ...invoice, status: invoice.status as "pending" | "paid" }}
      customers={customers}
    />
  );
}