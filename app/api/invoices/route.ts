import type { NextRequest } from "next/server";
import sql from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const status = request.nextUrl.searchParams.get("status");

    const invoices = status
      ? await sql`
          SELECT invoices.amount, customers.name
          FROM invoices
          JOIN customers ON invoices.customer_id = customers.id
          WHERE invoices.status = ${status}
        `
      : await sql`
          SELECT invoices.amount, customers.name
          FROM invoices
          JOIN customers ON invoices.customer_id = customers.id
        `;

    return Response.json(invoices);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Error fetching invoices" }, { status: 500 });
  }
}
