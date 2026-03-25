const db = require('./config/db');

async function fixForeignKeys() {
  try {
    const promiseDb = db.promise ? db.promise() : db; // Check if it's already a promise pool
    
    // Get all foreign keys in the REAL_ESTATE_DB database
    const [fks] = await promiseDb.query(`
      SELECT TABLE_NAME, CONSTRAINT_NAME, COLUMN_NAME, REFERENCED_TABLE_NAME, REFERENCED_COLUMN_NAME
      FROM information_schema.KEY_COLUMN_USAGE
      WHERE TABLE_SCHEMA = 'REAL_ESTATE_DB' AND REFERENCED_TABLE_NAME IS NOT NULL
    `);
    
    console.log(`Found ${fks.length} foreign keys to update...`);
    
    for (let fk of fks) {
      console.log(`Updating ${fk.TABLE_NAME}.${fk.CONSTRAINT_NAME}...`);
      
      // Drop the existing foreign key constraint
      await promiseDb.query(`ALTER TABLE ${fk.TABLE_NAME} DROP FOREIGN KEY ${fk.CONSTRAINT_NAME}`);
      
      // Re-add the foreign key constraint with ON DELETE CASCADE
      await promiseDb.query(`
        ALTER TABLE ${fk.TABLE_NAME} 
        ADD CONSTRAINT ${fk.CONSTRAINT_NAME} 
        FOREIGN KEY (${fk.COLUMN_NAME}) 
        REFERENCES ${fk.REFERENCED_TABLE_NAME}(${fk.REFERENCED_COLUMN_NAME}) 
        ON DELETE CASCADE
      `);
      
      console.log(`✅ Updated ${fk.TABLE_NAME}.${fk.CONSTRAINT_NAME}`);
    }
    
    console.log('All foreign keys have been updated with ON DELETE CASCADE.');
    process.exit(0);
  } catch (error) {
    console.error('Error fixing foreign keys:', error);
    process.exit(1);
  }
}

fixForeignKeys();
