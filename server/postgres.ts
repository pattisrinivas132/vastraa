import { Pool, type PoolClient } from "pg";

let pool: Pool | undefined;
function connection() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required for catalogue and orders");
  return pool ||= new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
}
const parameters = (sql: string) => { let n = 0; return sql.replace(/\?/g, () => `$${++n}`); };
class Statement {
  values: (string | number | null)[] = [];
  constructor(readonly sql: string, readonly db: Pool | PoolClient) {}
  bind(...values: (string | number | null)[]) { this.values = values; return this; }
  async first<T>() { return (await this.db.query<T & import("pg").QueryResultRow>(parameters(this.sql), this.values)).rows[0] || null; }
  async all<T>() { return { results: (await this.db.query<T & import("pg").QueryResultRow>(parameters(this.sql), this.values)).rows }; }
  async run() { return this.db.query(parameters(this.sql), this.values); }
}
export function postgresDb() {
  return {
    prepare: (sql: string) => new Statement(sql, connection()),
    batch: async (statements: Statement[]) => {
      const client = await connection().connect();
      try {
        await client.query("BEGIN");
        const results = [];
        for (const statement of statements) results.push(await new Statement(statement.sql, client).bind(...statement.values).run());
        await client.query("COMMIT");
        return results.map(result => ({ results: result.rows }));
      } catch (error) { await client.query("ROLLBACK"); throw error; }
      finally { client.release(); }
    },
  };
}
