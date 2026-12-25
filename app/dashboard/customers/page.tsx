export const dynamic = "force-dynamic";

export default async function CustomersPage() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return <h1>Customers</h1>;
}