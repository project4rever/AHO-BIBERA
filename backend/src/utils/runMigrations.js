const fs = require('fs');
const path = require('path');
const db = require('../config/db');

(async () => {
  const migrationPath = path.join(__dirname, '../../migrations/001_init.sql');
  const sql = fs.readFileSync(migrationPath, 'utf8');
  await db.query(sql);
  console.log('Migrations applied');
  process.exit(0);
})();
