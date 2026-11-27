import { Pool } from "pg";
import { readFile } from "node:fs/promises";

export async function provisionRuntime(
  migrationUrl: string,
  runtimeUrl: string,
) {
  const migration = new URL(migrationUrl);
  const runtime = new URL(runtimeUrl);
  if (
    migration.host !== runtime.host ||
    migration.pathname !== runtime.pathname ||
    decodeURIComponent(runtime.username) !== "emailmarket_runtime" ||
    !runtime.password ||
    runtime.username === migration.username
  ) {
    throw new Error(
      "Runtime URL must identify emailmarket_runtime on the migration database",
    );
  }
  const pool = new Pool({ connectionString: migrationUrl });
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(174603)");
    const role = await client.query(
      "SELECT rolname FROM pg_roles WHERE rolname='emailmarket_runtime'",
    );
    if (!role.rowCount)
      await client.query("CREATE ROLE emailmarket_runtime LOGIN");
    const password = decodeURIComponent(runtime.password);
    await client.query(
      "ALTER ROLE emailmarket_runtime WITH LOGIN INHERIT NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS PASSWORD " +
        client.escapeLiteral(password),
    );
    await client.query("GRANT emailmarket_app TO emailmarket_runtime");
    await client.query("COMMIT");
  } catch {
    await client.query("ROLLBACK");
    throw new Error(
      "Runtime provisioning failed; inspect database server logs",
    );
  } finally {
    client.release();
    await pool.end();
  }
  const verification = new Pool({ connectionString: runtimeUrl });
  try {
    const check = await readFile(
      new URL("../../db/check-runtime.sql", import.meta.url),
      "utf8",
    );
    await verification.query(check);
  } finally {
    await verification.end();
  }
}
if (process.argv[1]?.endsWith("provision-runtime.js")) {
  const migration = process.env.MIGRATION_DATABASE_URL;
  const runtime = process.env.DATABASE_URL;
  if (!migration || !runtime)
    throw new Error("MIGRATION_DATABASE_URL and DATABASE_URL are required");
  await provisionRuntime(migration, runtime);
  console.log("Restricted runtime login provisioned and verified.");
}
