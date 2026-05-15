import mysql from 'mysql2/promise'

// ─── Connection Pool ──────────────────────────────────────────────────────────
// Menggunakan pool untuk efisiensi koneksi pada environment Next.js
// Pool dibuat sekali dan di-reuse oleh semua request (singleton pattern)

declare global {
  // eslint-disable-next-line no-var
  var _mysqlPool: mysql.Pool | undefined
}

function createPool(): mysql.Pool {
  return mysql.createPool({
    host:               process.env.DB_HOST     || 'localhost',
    port:               parseInt(process.env.DB_PORT || '3306'),
    database:           process.env.DB_NAME     || 'baura_db',
    user:               process.env.DB_USER     || 'baura_user',
    password:           process.env.DB_PASSWORD || '',
    waitForConnections: true,
    connectionLimit:    10,
    queueLimit:         0,
    charset:            'utf8mb4',
    timezone:           '+07:00', // WIB
  })
}

// Singleton pool — mencegah koneksi overflow saat hot-reload di development
const pool = global._mysqlPool ?? createPool()

if (process.env.NODE_ENV !== 'production') {
  global._mysqlPool = pool
}

export default pool

// ─── Helper Functions ─────────────────────────────────────────────────────────

/**
 * Execute a query and return rows
 */
export async function query<T = mysql.RowDataPacket>(
  sql: string,
  params?: unknown[]
): Promise<T[]> {
  const [rows] = await pool.execute<mysql.RowDataPacket[]>(sql, params as any)
  return rows as T[]
}

/**
 * Execute an INSERT/UPDATE/DELETE and return result
 */
export async function execute(
  sql: string,
  params?: unknown[]
): Promise<mysql.ResultSetHeader> {
  const [result] = await pool.execute<mysql.ResultSetHeader>(sql, params as any)
  return result
}

/**
 * Get a single row
 */
export async function queryOne<T = mysql.RowDataPacket>(
  sql: string,
  params?: unknown[]
): Promise<T | null> {
  const rows = await query<T>(sql, params)
  return rows[0] ?? null
}
