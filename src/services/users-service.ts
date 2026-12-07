import { eq } from "drizzle-orm";
import { db } from "../db";
import { users } from "../db/schema";

export interface RegisterUserInput {
  name: string;
  email: string;
  password: string;
}

export class EmailAlreadyExistsError extends Error {
  constructor(message = "email sudah terdaftar") {
    super(message);
    this.name = "EmailAlreadyExistsError";
  }
}

function isDuplicateEntryError(err: unknown): boolean {
  if (typeof err !== "object" || err === null) {
    return false;
  }

  const record = err as { code?: unknown; cause?: unknown };
  if (record.code === "ER_DUP_ENTRY") {
    return true;
  }

  if (typeof record.cause === "object" && record.cause !== null) {
    return (record.cause as { code?: unknown }).code === "ER_DUP_ENTRY";
  }

  return false;
}

/**
 * Mendaftarkan user baru dengan email unik dan password ter-hash bcrypt.
 */
export async function registerUser(input: RegisterUserInput): Promise<void> {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();

  const existingUser = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existingUser.length > 0) {
    throw new EmailAlreadyExistsError();
  }

  const hashedPassword = await Bun.password.hash(input.password, {
    algorithm: "bcrypt",
    cost: 10,
  });

  try {
    await db.insert(users).values({
      name,
      email,
      password: hashedPassword,
    });
  } catch (err) {
    if (isDuplicateEntryError(err)) {
      throw new EmailAlreadyExistsError();
    }
    throw err;
  }
}
