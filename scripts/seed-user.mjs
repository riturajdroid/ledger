import postgres from "postgres";
import bcrypt from "bcryptjs";

const sql = postgres(process.env.DATABASE_URL, { ssl: "require" });

await sql`CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  password text NOT NULL)`;

const hash = await bcrypt.hash("123456", 10);
await sql`INSERT INTO users (email, password)
  VALUES ('user@nextmail.com', ${hash}) ON CONFLICT DO NOTHING`;

await sql.end();