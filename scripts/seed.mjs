import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL, { ssl: "require" });

await sql.begin(async (tx) => {
  await tx`DROP TABLE IF EXISTS invoices, customers`;

  await tx`
    CREATE TABLE customers (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      name text NOT NULL
    )`;

  await tx`
    CREATE TABLE invoices (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      customer_id uuid NOT NULL REFERENCES customers(id),
      amount integer NOT NULL,
      status text NOT NULL CHECK (status IN ('pending', 'paid')),
      date date NOT NULL
    )`;

  await tx`
    INSERT INTO customers (name)
    VALUES ('Asha Rao'), ('Ben Cole'), ('Chen Li'), ('Dia Shah')`;

  // 10 invoices per customer, so pagination has something to do later
  await tx`
    INSERT INTO invoices (customer_id, amount, status, date)
    SELECT c.id,
           1000 + floor(random() * 50000)::int,
           CASE WHEN n % 2 = 0 THEN 'paid' ELSE 'pending' END,
           current_date - n
    FROM customers c CROSS JOIN generate_series(1, 10) AS n`;

  // one known row to query for
  await tx`
    INSERT INTO invoices (customer_id, amount, status, date)
    SELECT id, 666, 'pending', current_date
    FROM customers WHERE name = 'Chen Li'`;
});

console.log("Seeded");
await sql.end();