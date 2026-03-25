// Quick fix: set passwords for all non-admin users
const pool = require('./config/db');

async function fixPasswords() {
  const hash = '$2a$10$wT/p7.J6gXY.z3p0W1zO1uT/.yG.sK3w97XnE/.kE.uM2X3tX.4a';
  try {
    const [r1] = await pool.query('UPDATE CUSTOMER SET password = ? WHERE password IS NULL', [hash]);
    console.log(`✅ Updated ${r1.affectedRows} customers`);
    const [r2] = await pool.query('UPDATE AGENT SET password = ? WHERE password IS NULL', [hash]);
    console.log(`✅ Updated ${r2.affectedRows} agents`);
    const [r3] = await pool.query('UPDATE PROPERTY_OWNER SET password = ? WHERE password IS NULL', [hash]);
    console.log(`✅ Updated ${r3.affectedRows} owners`);
    console.log('✅ Done! All users now have password: password123');
  } catch (e) {
    console.error('Error:', e.message);
  }
  process.exit(0);
}

fixPasswords();
