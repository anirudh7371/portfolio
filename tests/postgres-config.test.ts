import { describe, expect, it } from "vitest";
import { createPgClientConfig } from "../lib/postgres-config";

describe("createPgClientConfig", () => {
  it("uses verified TLS with the Supabase CA for Supabase hosts", () => {
    const config = createPgClientConfig(
      "postgres://user:password@aws-0-ap-south-1.pooler.supabase.com:6543/postgres?sslmode=require&pgbouncer=true",
      {},
    );

    expect((config as Record<string, unknown>).sslmode).toBe("verify-full");
    expect(config.ssl).toMatchObject({
      rejectUnauthorized: true,
    });
    expect(typeof config.ssl === "object" && config.ssl.ca).toContain("BEGIN CERTIFICATE");
  });

  it("prefers a custom CA certificate and expands escaped newlines", () => {
    const certificate = "-----BEGIN CERTIFICATE-----\\ncustom-ca\\n-----END CERTIFICATE-----";
    const config = createPgClientConfig(
      "postgres://user:password@db.example.com:5432/postgres?sslmode=require",
      { DATABASE_CA_CERT: certificate },
    );

    expect(typeof config.ssl === "object" && config.ssl.ca).toBe(
      "-----BEGIN CERTIFICATE-----\ncustom-ca\n-----END CERTIFICATE-----",
    );
    expect(typeof config.ssl === "object" && config.ssl.rejectUnauthorized).toBe(true);
  });

  it("does not inject the Supabase CA for other Postgres hosts", () => {
    const config = createPgClientConfig(
      "postgres://user:password@db.example.com:5432/postgres?sslmode=require",
      {},
    );

    expect(typeof config.ssl === "object" && config.ssl.ca).toBeUndefined();
  });
});
