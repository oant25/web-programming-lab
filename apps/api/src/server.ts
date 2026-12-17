import { app } from "./app.js";
import { prisma } from "./db.js";

const port = Number(process.env.PORT ?? 4000);
const host = process.env.API_HOST?.trim() || "127.0.0.1";

if (!Number.isInteger(port) || port < 1 || port > 65_535) {
  throw new Error("PORT must be an integer between 1 and 65535.");
}

const server = app.listen(port, host, (error) => {
  if (error) {
    throw error;
  }

  console.log(`API listening on ${host}:${port}`);
});

function shutdown() {
  process.off("SIGINT", shutdown);
  process.off("SIGTERM", shutdown);

  server.close(() => {
    prisma.$disconnect().catch((error: unknown) => {
      console.error("Failed to close the database connection", error);
      process.exitCode = 1;
    });
  });
}

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
