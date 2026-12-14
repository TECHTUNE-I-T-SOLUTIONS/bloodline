import { readFileSync } from "node:fs";
import { Client } from "pg";

const connectionString = process.env.SUPABASE_DB_URL;
if (!connectionString) {
  console.error("SUPABASE_DB_URL is not set");
  process.exit(1);
}

const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/apply-sql.mjs <file.sql>");
  process.exit(1);
}

let client;
try {
  client = new Client({ connectionString });
  await client.connect();
} catch {
  client = new Client({ connectionString, ssl: { rejectUnauthorized: false } });
  await client.connect();
}

try {
  const sql = readFileSync(file, "utf8");
  await client.query(sql);
  console.log(`Applied ${file}`);
} catch (err) {
  console.error(`Failed to apply ${file}: ${err.message}`);
  process.exit(1);
} finally {
  await client.end();
}
