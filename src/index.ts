import { Elysia } from "elysia";
import { env } from "./config/env";
import { routes } from "./routes";

export const app = new Elysia().use(routes).listen(env.PORT);

console.log(
  `Server is running at http://${app.server?.hostname}:${app.server?.port}`
);
