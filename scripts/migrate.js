/**
 * scripts/migrate.js
 * Jalankan: node scripts/migrate.js
 * Pastikan file .env.local sudah dikonfigurasi sebelum menjalankan script ini.
 */

require('dotenv').config({ path: '.env.local' })
const mysql = require('mysql2/promise')
const fs    = require('fs')
const path  = require('path')

async function migrate() {
  const connection = await mysql.createConnection({
    host:     process.env.DB_HOST     || 'localhost',
    port:     parseInt(process.env.DB_PORT || '3306'),
    user:     process.env.DB_USER     || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
  })

  console.log('✅ Terhubung ke MySQL')

  const schemaPath = path.join(__dirname, '../database/schema.sql')
  const schema     = fs.readFileSync(schemaPath, 'utf8')

  // Split on semicolons but preserve multi-line statements
  const statements = schema
    .split(/;\s*\n/)
    .map(s => s.trim())
    .filter(s => s.length > 0 && !s.startsWith('--'))

  let success = 0
  let skipped = 0

  for (const stmt of statements) {
    try {
      await connection.execute(stmt)
      success++
    } catch (err) {
      if (err.code === 'ER_TABLE_EXISTS_ERROR' || err.code === 'ER_DUP_ENTRY') {
        skipped++
      } else {
        console.warn('⚠️  Skipping statement:', err.message.slice(0, 80))
        skipped++
      }
    }
  }

  console.log(`✅ Migrasi selesai: ${success} berhasil, ${skipped} dilewati`)
  await connection.end()
}

migrate().catch(err => {
  console.error('❌ Migrasi gagal:', err.message)
  process.exit(1)
})
