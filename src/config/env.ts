export const env = {
  PORT: Number(process.env.PORT ?? 3000),
  DATABASE_URL:
    process.env.DATABASE_URL ?? "mysql://root:@localhost:3306/belajar_vibecoding",
};
