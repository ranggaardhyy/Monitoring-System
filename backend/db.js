import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  user: "monitoring_user",      // ganti sesuai user PostgreSQL kamu
  host: "localhost",
  database: "monitoring",
  password: "testing123",  // ganti sesuai password PostgreSQL kamu
  port: 5432,
});
