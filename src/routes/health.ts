import { Elysia } from "elysia";
import { checkDatabaseConnection } from "../db";

export const healthRoutes = new Elysia().get("/health", async ({ set }) => {
  const dbStatus = await checkDatabaseConnection();

  if (!dbStatus.connected) {
    set.status = 503;
    return {
      status: "degraded",
      database: "disconnected",
      error: dbStatus.error,
      timestamp: new Date().toISOString(),
    };
  }

  return {
    status: "ok",
    database: "connected",
    timestamp: new Date().toISOString(),
  };
});
