import { Elysia, t } from "elysia";
import {
  EmailAlreadyExistsError,
  registerUser,
} from "../services/users-service";

export const usersRoutes = new Elysia({ prefix: "/api/users" })
  .onError(({ code, set }) => {
    if (code === "VALIDATION") {
      set.status = 400;
      return {
        error: "name, email, dan password wajib diisi dengan format yang valid",
      };
    }

    if (code === "PARSE") {
      set.status = 400;
      return {
        error: "format JSON request body tidak valid",
      };
    }
  })
  .post(
    "/",
    async ({ body, set }) => {
      const name = body.name.trim();
      const email = body.email.trim();
      const password = body.password;

      if (!name || !email || !password) {
        set.status = 400;
        return { error: "name, email, dan password tidak boleh kosong" };
      }

      if (!email.includes("@")) {
        set.status = 400;
        return { error: "format email tidak valid" };
      }

      try {
        await registerUser({ name, email, password });
        set.status = 201;
        return { data: "ok" };
      } catch (err) {
        if (err instanceof EmailAlreadyExistsError) {
          set.status = 409;
          return { error: err.message };
        }

        set.status = 500;
        return { error: "terjadi kesalahan pada server" };
      }
    },
    {
      body: t.Object({
        name: t.String(),
        email: t.String(),
        password: t.String(),
      }),
    }
  );
