const bcrypt = require('bcryptjs');
const pool = require('./config/db');

async function test() {
  const [rows] = await pool.query('SELECT email, password FROM AGENT LIMIT 1');
  const agent = rows[0];
  console.log('Email:', agent.email);
  console.log('Hash:', agent.password);
  const match = await bcrypt.compare('password123', agent.password);
  console.log('password123 match:', match);
  process.exit(0);
}
test();
