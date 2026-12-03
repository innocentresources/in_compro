// Set or reset an admin password. Nothing secret is stored in this file.
// Run:  node prisma/seed.js
import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

let hide = false;
const out = new Writable({
  write(chunk, _enc, done) {
    if (!hide) process.stdout.write(chunk);
    done();
  },
});
const rl = createInterface({ input: process.stdin, output: out, terminal: true });
const ask = (question, secret = false) =>
  new Promise((resolve) => {
    hide = false;
    rl.question(question, (answer) => {
      if (secret) process.stdout.write("\n");
      hide = false;
      resolve(answer.trim());
    });
    hide = secret;
  });

let prisma;
try {
  const url =
    process.env.DATABASE_URL ||
    (await ask("Paste DATABASE_URL from Vercel (input hidden): ", true));
  const db = url.replace(/^DATABASE_URL=/, "").replace(/^["']|["']$/g, "");
  if (!db.startsWith("mongo"))
    throw new Error("What you pasted is not the database address (it starts with mongodb). Nothing was changed.");
  prisma = new PrismaClient({ datasources: { db: { url: db } } });

  const users = await prisma.user.findMany({ select: { email: true } });
  console.log("Admin accounts:", users.map((u) => u.email).join(", ") || "none");
  const email = (await ask(`Email [${users[0]?.email ?? ""}]: `)) || users[0]?.email;
  if (!email) throw new Error("An email address is required.");

  // Ask again on a mistake, so the database address is not needed a second time.
  let password;
  for (;;) {
    password = await ask("New password, 12+ characters (hidden): ", true);
    if (password.length < 12) console.log("Too short, try again.");
    else if (password !== (await ask("Type it again (hidden): ", true)))
      console.log("The two did not match, try again.");
    else break;
  }

  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.user.upsert({
    where: { email },
    update: { passwordHash },
    create: { name: "Admin", email, passwordHash, role: "ADMIN" },
  });
  console.log(`Password set for ${email}.`);
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
} finally {
  rl.close();
  await prisma?.$disconnect();
}
