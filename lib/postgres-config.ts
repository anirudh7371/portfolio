import type { ClientConfig } from "pg";
import { parseIntoClientConfig } from "pg-connection-string";
import { SUPABASE_ROOT_CA_2021 } from "./supabase-ca";

function withVerifiedSslMode(connectionString: string) {
  try {
    const url = new URL(connectionString);
    if (url.searchParams.get("sslmode") === "require") {
      url.searchParams.set("sslmode", "verify-full");
    }
    return url.toString();
  } catch {
    return connectionString;
  }
}

function isSupabaseHost(host: string | undefined) {
  const normalizedHost = host?.toLowerCase() ?? "";
  return (
    normalizedHost === "supabase.com" ||
    normalizedHost === "supabase.co" ||
    normalizedHost.endsWith(".supabase.com") ||
    normalizedHost.endsWith(".supabase.co")
  );
}

function certificateFromEnv(value: string | undefined) {
  const certificate = value?.trim();
  if (!certificate) {
    return undefined;
  }
  return certificate.replace(/\\n/g, "\n");
}

export function createPgClientConfig(
  connectionString: string,
  env: NodeJS.Dict<string> = process.env,
): ClientConfig {
  const config = parseIntoClientConfig(withVerifiedSslMode(connectionString));
  const certificate =
    certificateFromEnv(env.DATABASE_CA_CERT) ??
    (isSupabaseHost(config.host) ? SUPABASE_ROOT_CA_2021 : undefined);

  if (!certificate) {
    return config;
  }

  config.ssl = {
    ...(typeof config.ssl === "object" ? config.ssl : {}),
    ca: certificate,
    rejectUnauthorized: true,
  };

  return config;
}
