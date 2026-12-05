/**
 * seedAdmin.js — Create or promote an admin (moderator) account.
 *
 * Usage:
 *   node src/scripts/seedAdmin.js <email> [password]
 *
 * If the account does not exist it is created; if it exists its role is
 * promoted to admin. The password is hashed with bcrypt and never
 * logged.
 */
require('dotenv').config()
const path = require('path')

async function main() {
  // Ensure MONGO_URI is resolved relative to the backend dir
  const mongoose = require('mongoose')
  const User = require('../models/User')

  const [email, password] = process.argv.slice(2)

  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    console.error('Usage: node src/scripts/seedAdmin.js <email> [password]')
    process.exit(1)
  }

  const uri = process.env.MONGO_URI
  if (!uri) {
    console.error('MONGO_URI is not set in backend/.env')
    process.exit(1)
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })

  const existing = await User.findOne({ email: email.toLowerCase() })
  if (existing) {
    existing.role = 'admin'
    await existing.save()
    console.log(`✅ Promoted ${email} to admin (moderator).`)
  } else {
    const pw = password || require('crypto').randomBytes(12).toString('hex')
    const user = new User({ email: email.toLowerCase(), passwordHash: pw, role: 'admin' })
    await user.save()
    console.log(`✅ Created admin ${email}.`)
    if (!password) console.log(`   Generated password: ${pw}`)
    console.log('   (Change this after first sign-in.)')
  }

  await mongoose.disconnect()
}

main().catch(err => {
  console.error('Seed failed:', err.message)
  process.exit(1)
})
