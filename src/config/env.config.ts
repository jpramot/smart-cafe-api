import z from "zod";
import "dotenv/config";

const envSchema = z.object({
  PORT: z.coerce.number().max(65535),
  DATABASE_URL: z.url(),
  JWT_SECRET: z.string().min(10),
  JWT_EXPIRES_IN: z.coerce.number().max(3600),
});

function envConfig(): z.infer<typeof envSchema> {
  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    console.error(result.error);
    process.exit(1);
  }
  return result.data;
}

export default envConfig();
