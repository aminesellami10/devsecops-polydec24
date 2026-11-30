import { Client } from 'pg';

export default async function handler(req, res) {
  const userId = Number(req.query.id);

  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(400).json({ error: 'Invalid user id' });
  }

  const client = new Client({
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  });

  await client.connect();

  try {
    // bearer:disable javascript_lang_sql_injection
    const result = await client.query('SELECT * FROM users WHERE id = $1', [userId]);
    res.status(200).json({ user: result.rows[0] });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  } finally {
    await client.end();
  }
}