/**
 * Helper opsional untuk generate hash bcrypt password admin.
 * Jalankan: npx tsx scripts/seed.ts "password-anda"
 */
import bcrypt from "bcryptjs";

const password = process.argv[2];

if (!password) {
  console.error("Gunakan: npx tsx scripts/seed.ts <password>");
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 10);
console.log("\nTambahkan baris berikut ke .env.local:\n");
console.log(`ADMIN_PASSWORD_HASH=${hash}\n`);
