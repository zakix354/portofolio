/**
 * Verifikasi kredensial admin.
 * Admin tunggal dikonfigurasi lewat environment variable:
 *  - ADMIN_EMAIL
 *  - ADMIN_PASSWORD_HASH (hash bcrypt, bukan plaintext)
 */
import bcrypt from "bcryptjs";

export async function verifyAdminCredentials(
  email: string,
  password: string
): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL;
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;

  if (!adminEmail || !passwordHash) {
    throw new Error(
      "ADMIN_EMAIL / ADMIN_PASSWORD_HASH belum dikonfigurasi di .env.local"
    );
  }

  if (email.trim().toLowerCase() !== adminEmail.trim().toLowerCase()) {
    return false;
  }

  return bcrypt.compare(password, passwordHash);
}
