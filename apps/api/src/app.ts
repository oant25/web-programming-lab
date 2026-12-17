import express from "express";
import { catalogRouter } from "./catalog.js";
import { prisma } from "./db.js";

export const app = express();

app.disable("x-powered-by");

app.get("/health", async (_request, response) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch (error) {
    console.error("Database readiness check failed", error);
    response.status(503).json({ status: "unavailable" });
    return;
  }

  response.json({ status: "ok" });
});

app.use("/api", catalogRouter);

app.use((_request, response) => {
  response.status(404).json({ error: "Not found" });
});
