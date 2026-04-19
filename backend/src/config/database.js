import mysql from "mysql2/promise";

let pool = null;
let mode = "demo";

export async function initializeDatabase() {
  const hasConfig = process.env.MYSQL_HOST && process.env.MYSQL_USER && process.env.MYSQL_DATABASE;
  if (!hasConfig) {
    mode = "demo";
    return;
  }

  try {
    pool = mysql.createPool({
      host: process.env.MYSQL_HOST,
      port: Number(process.env.MYSQL_PORT || 3306),
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DATABASE,
      waitForConnections: true,
      connectionLimit: 10,
      namedPlaceholders: true
    });

    await pool.query("SELECT 1");
    mode = "mysql";
  } catch (error) {
    mode = "demo";
    pool = null;
    console.warn("MySQL unavailable. Falling back to demo mode.", error.message);
  }
}

export function getDatabaseStatus() {
  return {
    mode,
    ready: mode === "mysql",
    message:
      mode === "mysql"
        ? "Connected to MySQL."
        : "Running with in-memory demo data. Import backend/database/schema.sql and seed.sql to enable MySQL mode."
  };
}

export function getPool() {
  return pool;
}
