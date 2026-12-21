import { Pool } from 'pg';
import dotenv from 'dotenv';
import path from 'path';

// Load env from project root
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error('DATABASE_URL not set');
  process.exit(1);
}

// Mask URL for display
const masked = databaseUrl.replace(/:([^:@]+)@/, ':****@');
console.log('Connecting to:', masked);

const pool = new Pool({ connectionString: databaseUrl });

try {
  const client = await pool.connect();
  const result = await client.query('SELECT current_database(), current_user, NOW()');
  console.log('Database:', result.rows[0].current_database);
  console.log('User:', result.rows[0].current_user);
  console.log('Time:', result.rows[0].now);
  client.release();
  await pool.end();
  console.log('Connection test PASSED');
} catch (err) {
  console.error('Connection failed:', err.message);
  process.exit(1);
}
