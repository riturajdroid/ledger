import { getPendingTotal } from "@/lib/data";

export default async function PendingTotal() {
  const total = await getPendingTotal();
  return <p>Pending total: ${(total / 100).toFixed(2)}</p>;
}