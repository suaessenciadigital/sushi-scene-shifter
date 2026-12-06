import { createClient } from "@supabase/supabase-js";
import { describe, expect, it } from "vitest";

// Real anonymous API requests: no credentials, sessions or demo bypasses.
const client = createClient(import.meta.env['VITE_SUPABASE_URL'], import.meta.env['VITE_SUPABASE_PUBLISHABLE_KEY'], {
  auth: { persistSession: false, autoRefreshToken: false },
});

describe("restaurant admin access", () => {
  it("allows visitors to read restaurant settings", async () => {
    const { data, error } = await client.from("site_settings").select("id").eq("id", 1).single();
    expect(error).toBeNull();
    expect(data?.id).toBe(1);
  });
  it("does not expose user profiles to anonymous visitors", async () => {
    const { data, error } = await client.from("profiles").select("id");
    expect(error !== null || (data ?? []).length === 0).toBe(true);
  });
  it("does not allow anonymous visitors to register menu products", async () => {
    const { error } = await client.from("products").insert({
      name: "Security access check", description: "", category: "Combos", price: 10,
    });
    expect(error?.code).toBe("42501");
  });
  it("does not let anonymous visitors assign themselves admin", async () => {
    const { error } = await client.from("user_roles").insert({
      user_id: "00000000-0000-4000-8000-000000000099", role: "admin",
    });
    expect(error?.code).toBe("42501");
  });
});
