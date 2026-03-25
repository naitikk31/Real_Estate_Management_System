const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function hashPasswords() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log('Connected to DB');

    // 1. Alter tables to add password column
    const queries = [
      'ALTER TABLE CUSTOMER ADD COLUMN password VARCHAR(255)',
      'ALTER TABLE AGENT ADD COLUMN password VARCHAR(255)',
      'ALTER TABLE PROPERTY_OWNER ADD COLUMN password VARCHAR(255)'
    ];

    for (const q of queries) {
      try { await connection.query(q); console.log('Executed:', q); } 
      catch (e) { console.log('Skipped or Error:', e.message); }
    }

    // 2. Hash password123
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash('password123', salt);

    // 3. Update all records to have the default password
    await connection.query('UPDATE CUSTOMER SET password = ? WHERE password IS NULL', [hash]);
    await connection.query('UPDATE AGENT SET password = ? WHERE password IS NULL', [hash]);
    await connection.query('UPDATE PROPERTY_OWNER SET password = ? WHERE password IS NULL', [hash]);

    console.log('Successfully added passwords to all Customers, Agents, and Owners.');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

hashPasswords();
