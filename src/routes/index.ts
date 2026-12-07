import { Elysia } from "elysia";
import { healthRoutes } from "./health";
import { usersRoutes } from "./users-route";

export const routes = new Elysia()
  .get("/", () => ({
    status: "active",
    message: "ElysiaJS + Drizzle ORM + MySQL starter is running",
  }))
  .use(healthRoutes)
  .use(usersRoutes);
