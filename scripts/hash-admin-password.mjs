// Prints the hash for a new admin password.
//
//   node scripts/hash-admin-password.mjs "your new password"
//
// Put the printed value in the ADMIN_PASSWORD_HASH GitHub secret (the deploy
// workflow passes it to the site), or replace DEFAULT_ADMIN_PASSWORD_HASH in
// app/api/[[...path]]/route.js. The password itself is never stored.
import { hashAdminPassword } from '../lib/adminAuth.mjs'

const password = process.argv[2]
if (!password || password.length < 12) {
  console.error('Usage: node scripts/hash-admin-password.mjs "<password of at least 12 characters>"')
  process.exit(1)
}
console.log(await hashAdminPassword(password))
