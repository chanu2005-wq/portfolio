import { Pool } from 'pg';

let pool = null;

export function getPool() {
  if (!pool) {
    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
      throw new Error('DATABASE_URL environment variable is not set');
    }
    pool = new Pool({
      connectionString: databaseUrl,
    });
    pool.on('error', (err) => {
      console.error('Unexpected PostgreSQL idle client error', err.message);
    });
  }
  return pool;
}

export async function query(text, params) {
  const start = Date.now();
  try {
    const result = await getPool().query(text, params);
    const duration = Date.now() - start;
    console.log('Executed query', { text: text.substring(0, 100), duration, rows: result.rowCount });
    return result;
  } catch (error) {
    console.error('Database query error:', error.message);
    throw error;
  }
}

export async function getClient() {
  return getPool().connect();
}

export async function checkDatabaseConnection() {
  try {
    const result = await getPool().query('SELECT current_database(), current_user, NOW()');
    return {
      success: true,
      database: result.rows[0].current_database,
      user: result.rows[0].current_user,
      now: result.rows[0].now,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function closePool() {
  if (pool) {
    await pool.end();
    pool = null;
  }
}
