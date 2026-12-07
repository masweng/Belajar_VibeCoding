import { Elysia } from "elysia";
import { healthRoutes } from "./health";

export const routes = new Elysia()
  .get("/", () => ({
    status: "active",
    message: "ElysiaJS + Drizzle ORM + MySQL starter is running",
  }))
  .use(healthRoutes);
